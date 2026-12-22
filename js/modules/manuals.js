import { fetchCollection, saveDocument, deleteDocument, isAdminUser } from "../firebase-service.js";
import { DEFAULT_MANUALS, DEFAULT_EMAIL_REQUESTS } from "../data-defaults.js";
import { openModal, closeModal, refreshCurrentRoute } from "../router.js";

const TAB_LABELS = {
  all: "전체 보기",
  manual: "업무 매뉴얼",
  airline: "항공사별 규정",
  requests: "항공사 메일 요청 (Notice)",
  special: "특수화물 / 서식",
  contact: "연락처 / 링크"
};

function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = String(html || "");
  return (div.textContent || div.innerText || "").trim();
}

function looksLikeHtml(str) {
  return /<(p|div|table|tr|td|th|img|ul|ol|li|br|h[1-6]|strong|b|em|u|hr)\b/i.test(String(str || ""));
}

// 안전한 HTML 정화 (표/그림/서식 유지 + XSS/엑셀 불필요 스타일 제거)
function sanitizeRichHtml(rawHtml) {
  const tpl = document.createElement("template");
  tpl.innerHTML = String(rawHtml || "");

  const allowedTags = new Set([
    "P", "DIV", "BR", "SPAN", "STRONG", "B", "EM", "I", "U", "S",
    "H1", "H2", "H3", "H4", "UL", "OL", "LI", "HR", "BLOCKQUOTE",
    "TABLE", "THEAD", "TBODY", "TFOOT", "TR", "TH", "TD", "IMG", "A", "CAPTION"
  ]);

  const walk = (node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.COMMENT_NODE) {
        child.remove();
        continue;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) continue;

      const tag = child.tagName.toUpperCase();
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "META" || tag === "LINK" || tag === "XML" || tag === "COLGROUP" || tag === "COL") {
        child.remove();
        continue;
      }
      if (!allowedTags.has(tag)) {
        const frag = document.createDocumentFragment();
        while (child.firstChild) frag.appendChild(child.firstChild);
        child.replaceWith(frag);
        walk(node);
        return;
      }

      // 허용 속성만 남기기
      const attrs = Array.from(child.attributes);
      for (const a of attrs) {
        const an = a.name.toLowerCase();
        const av = a.value || "";
        if (tag === "IMG" && an === "src") {
          if (!/^data:image\/|^https?:\/\//i.test(av.trim())) child.removeAttribute(a.name);
        } else if (tag === "IMG" && (an === "alt" || an === "width")) {
          // keep
        } else if (tag === "A" && an === "href") {
          if (!/^https?:\/\//i.test(av.trim())) child.removeAttribute(a.name);
          else {
            child.setAttribute("target", "_blank");
            child.setAttribute("rel", "noopener noreferrer");
          }
        } else if ((tag === "TD" || tag === "TH") && (an === "colspan" || an === "rowspan")) {
          // keep
        } else if (tag === "TABLE" && an === "class") {
          // keep
        } else if (an === "style") {
          // 안전하고 유용한 색상/정렬만 유지
          const safeStyles = [];
          const bgM = av.match(/background(?:-color)?\s*:\s*([^;]+)/i);
          const colM = av.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i);
          const taM = av.match(/text-align\s*:\s*(left|center|right)/i);
          if (bgM && !/url\(/i.test(bgM[1])) safeStyles.push(`background-color:${bgM[1].trim()}`);
          if (colM && !/url\(/i.test(colM[1])) safeStyles.push(`color:${colM[1].trim()}`);
          if (taM) safeStyles.push(`text-align:${taM[1]}`);
          if (safeStyles.length > 0) child.setAttribute("style", safeStyles.join(";"));
          else child.removeAttribute("style");
        } else {
          child.removeAttribute(a.name);
        }
      }

      if (tag === "TABLE") child.classList.add("rich-table");
      walk(child);
    }
  };

  walk(tpl.content);
  return tpl.innerHTML;
}

function renderManualBody(content) {
  const raw = String(content || "");
  if (looksLikeHtml(raw)) {
    return `<div class="rich-content">${sanitizeRichHtml(raw)}</div>`;
  }
  return `<div style="white-space:pre-line; line-height:1.65;">${esc(raw)}</div>`;
}

// 이미지 파일/클립보드 자동 압축 (Firestore 1MB 제한 방어)
function compressImageToDataUrl(fileOrBlob, maxWidth = 1100, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/webp", quality));
      };
      img.onerror = () => reject(new Error("이미지 로드 실패"));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("파일 읽기 실패"));
    reader.readAsDataURL(fileOrBlob);
  });
}

function tsvToHtmlTable(text) {
  const lines = String(text || "").split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return "";
  const rows = lines.map((l) => l.split("\t"));
  return `<table class="rich-table"><tbody>${rows.map((cols, idx) =>
    `<tr>${cols.map((c) => idx === 0 ? `<th>${esc(c.trim())}</th>` : `<td>${esc(c.trim())}</td>`).join("")}</tr>`
  ).join("")}</tbody></table><p><br></p>`;
}

export async function render(container, params = {}) {
  const activeTab = params.tab || "manual";
  const filterCode = (params.code || "").toUpperCase();
  const keyword = (params.keyword || "").toLowerCase();

  const [manuals, requests] = await Promise.all([
    fetchCollection("manuals", DEFAULT_MANUALS),
    fetchCollection("airline_requests", DEFAULT_EMAIL_REQUESTS)
  ]);

  const admin = isAdminUser();

  const filteredManuals = manuals.filter((m) => {
    const matchTab = activeTab === "all" || activeTab === "requests" ? true : m.category === activeTab;
    const matchCode = !filterCode || (m.airlineCode || "").toUpperCase().includes(filterCode);
    const plainBody = stripHtml(m.content);
    const matchKw = !keyword || `${m.title} ${m.summary} ${plainBody} ${m.airlineCode}`.toLowerCase().includes(keyword);
    return matchTab && matchCode && matchKw;
  });

  const filteredRequests = requests.filter((r) => {
    const matchCode = !filterCode || (r.airlineCode || "").toUpperCase().includes(filterCode);
    const matchKw = !keyword || `${r.title} ${r.content} ${r.airlineCode}`.toLowerCase().includes(keyword);
    return matchCode && matchKw;
  });

  const activeOnlyRequests = filteredRequests.filter((r) => r.status !== "종료");
  const isNoticeTab = activeTab === "requests";
  const bannerRequests = isNoticeTab ? filteredRequests : activeOnlyRequests;
  const showBanner = (isNoticeTab || activeTab === "airline" || activeTab === "all") && bannerRequests.length > 0;

  container.innerHTML = `
    <div class="breadcrumb">홈 / ${TAB_LABELS[activeTab] || "매뉴얼"}</div>
    <div class="page-header">
      <h2>${TAB_LABELS[activeTab] || "업무 매뉴얼 & 외항사 규정"}</h2>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${admin ? `<button type="button" class="btn btn-sky" id="btn-new-manual">+ 새 매뉴얼/규정 등록</button>` : ""}
        ${admin ? `<button type="button" class="btn btn-navy" id="btn-new-req">+ 항공사 메일 요청 등록</button>` : ""}
      </div>
    </div>

    <div class="sub-tabs">
      ${Object.entries(TAB_LABELS).map(([k, label]) =>
        `<button type="button" class="sub-tab ${activeTab === k ? "active" : ""}" data-mtab="${k}">${label}</button>`
      ).join("")}
    </div>

    <div class="card" style="margin-bottom:16px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
      <input type="text" id="m-filter-code" value="${esc(filterCode)}" placeholder="항공사 2코드 (예: CV, K4)" style="width:160px; padding:8px; border:1px solid var(--border); border-radius:4px; text-transform:uppercase;" />
      <input type="text" id="m-filter-kw" value="${esc(params.keyword || "")}" placeholder="키워드 검색 (ELI, MAG, RMD, Build-up 등)" style="flex:1; min-width:200px; padding:8px; border:1px solid var(--border); border-radius:4px;" />
      <button type="button" class="btn btn-navy" id="btn-m-search">필터 적용</button>
    </div>

    ${showBanner ? `
      <div class="alert-banner">
        <strong>📩 항공사 수시 메일 요청 (${activeOnlyRequests.length}건 유효)</strong>
        <div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;">
          ${bannerRequests.map((r) => isNoticeTab ? `
            <div style="background:#fff; border:1px solid var(--border-light); padding:10px 12px; border-radius:4px; display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
              <div style="flex:1; min-width:240px;">
                <span class="badge badge-code">${esc(r.airlineCode)}</span>
                <span class="badge ${r.status === "진행중" ? "badge-active" : r.status === "기간한정" ? "badge-temp" : "badge-expired"}">${esc(r.status)}</span>
                <strong>${esc(r.title)}</strong> <span style="font-size:12px; color:var(--text-muted);">(${esc(r.period || "")})</span>
                <div style="font-size:13px; color:var(--text-sub); margin-top:4px; white-space:pre-line;">${esc(r.content)}</div>
              </div>
              ${admin ? `
                <div style="display:flex; gap:6px;">
                  <button type="button" class="btn btn-outline btn-sm btn-edit-req" data-id="${esc(r.id)}">수정</button>
                  <button type="button" class="btn btn-danger btn-sm btn-del-req" data-id="${esc(r.id)}">삭제</button>
                </div>` : ""}
            </div>
          ` : `
            <div style="background:#fff; border:1px solid var(--border-light); padding:8px 12px; border-radius:4px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
              <div style="cursor:pointer; flex:1; min-width:220px;" class="btn-view-req" data-id="${esc(r.id)}">
                <span class="badge badge-code">${esc(r.airlineCode)}</span>
                <span class="badge ${r.status === "진행중" ? "badge-active" : "badge-temp"}">${esc(r.status)}</span>
                <strong>${esc(r.title)}</strong>
                <span style="font-size:12px; color:var(--text-muted);">(${esc(r.period || "")})</span>
              </div>
              <button type="button" class="btn btn-outline btn-sm btn-view-req" data-id="${esc(r.id)}">내용보기</button>
            </div>
          `).join("")}
        </div>
      </div>
    ` : (isNoticeTab ? `<div class="card">조건에 맞는 항공사 메일 요청이 없습니다.</div>` : "")}

    ${activeTab !== "requests" ? `
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${filteredManuals.length === 0 ? `<div class="card">검색 조건에 맞는 매뉴얼이 없습니다.</div>` : filteredManuals.map((m) => `
          <div class="card" style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
            <div style="flex:1; min-width:240px; cursor:pointer;" class="btn-view-manual" data-id="${esc(m.id)}">
              <div style="display:flex; gap:6px; align-items:center; margin-bottom:4px;">
                <span class="badge badge-code">${esc(m.airlineCode || "ALL")}</span>
                <span class="badge badge-pax">${esc(TAB_LABELS[m.category] || m.category)}</span>
                <span style="font-size:12px; color:var(--text-muted);">${esc(m.updatedAt || "")}</span>
              </div>
              <div style="font-size:15.5px; font-weight:700; color:var(--navy);">${esc(m.title)}</div>
              <div style="font-size:13px; color:var(--text-sub); margin-top:3px;">${esc(m.summary || "")}</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-sky btn-sm btn-view-manual" data-id="${esc(m.id)}">열람</button>
              ${admin ? `<button type="button" class="btn btn-outline btn-sm btn-edit-manual" data-id="${esc(m.id)}">수정</button>` : ""}
              ${admin ? `<button type="button" class="btn btn-danger btn-sm btn-del-manual" data-id="${esc(m.id)}">삭제</button>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    ` : ""}
  `;

  container.querySelectorAll("[data-mtab]").forEach((b) => {
    b.onclick = () => render(container, { ...params, tab: b.dataset.mtab });
  });
  const applyFilter = () => {
    render(container, {
      tab: activeTab,
      code: document.getElementById("m-filter-code").value.trim(),
      keyword: document.getElementById("m-filter-kw").value.trim()
    });
  };
  document.getElementById("btn-m-search").onclick = applyFilter;
  document.getElementById("m-filter-code").addEventListener("keydown", (e) => { if (e.key === "Enter") applyFilter(); });
  document.getElementById("m-filter-kw").addEventListener("keydown", (e) => { if (e.key === "Enter") applyFilter(); });

  const openManualDetail = (m) => {
    openModal(`[${m.airlineCode || "ALL"}] ${m.title}`, `
      <p style="color:var(--text-muted); font-size:12.5px; margin-top:0;">최종 수정: ${esc(m.updatedAt || "-")}</p>
      ${m.summary ? `<div style="background:#F1F5F9; padding:10px; border-radius:4px; margin-bottom:12px;"><strong>요약:</strong> ${esc(m.summary)}</div>` : ""}
      ${renderManualBody(m.content)}
      ${m.linkUrl ? `<div style="margin-top:14px;"><a href="${esc(m.linkUrl)}" target="_blank" rel="noopener" class="btn btn-sky btn-sm">첨부 문서 / Google Drive 열기</a></div>` : ""}
    `);
  };

  const openRequestDetail = (r) => {
    openModal(`[${r.airlineCode}] ${r.title}`, `
      <div style="display:flex; gap:8px; align-items:center; margin-bottom:12px; font-size:12.5px; color:var(--text-muted);">
        <span class="badge ${r.status === "진행중" ? "badge-active" : r.status === "기간한정" ? "badge-temp" : "badge-expired"}">${esc(r.status)}</span>
        <span>적용 기간: ${esc(r.period || "-")}</span>
        <span>· 수정일: ${esc(r.updatedAt || "-")}</span>
      </div>
      <div style="white-space:pre-line; line-height:1.65;">${esc(r.content)}</div>
    `);
  };

  container.querySelectorAll(".btn-view-manual").forEach((el) => {
    el.onclick = () => {
      const m = manuals.find((item) => item.id === el.dataset.id);
      if (m) openManualDetail(m);
    };
  });

  container.querySelectorAll(".btn-view-req").forEach((el) => {
    el.onclick = () => {
      const r = requests.find((item) => item.id === el.dataset.id);
      if (r) openRequestDetail(r);
    };
  });

  if (params.openId) {
    const target = manuals.find((item) => item.id === params.openId);
    if (target) openManualDetail(target);
  }

  document.getElementById("btn-new-manual")?.addEventListener("click", () => openManualForm(null, activeTab === "requests" ? "manual" : activeTab));
  document.getElementById("btn-new-req")?.addEventListener("click", () => openRequestForm(null));

  container.querySelectorAll(".btn-edit-manual").forEach((b) => {
    b.onclick = () => openManualForm(manuals.find((m) => m.id === b.dataset.id));
  });
  container.querySelectorAll(".btn-del-manual").forEach((b) => {
    b.onclick = async () => {
      if (confirm("이 매뉴얼을 삭제할까요?")) {
        await deleteDocument("manuals", b.dataset.id);
        refreshCurrentRoute();
      }
    };
  });
  container.querySelectorAll(".btn-edit-req").forEach((b) => {
    b.onclick = () => openRequestForm(requests.find((r) => r.id === b.dataset.id));
  });
  container.querySelectorAll(".btn-del-req").forEach((b) => {
    b.onclick = async () => {
      if (confirm("이 메일 요청을 삭제할까요?")) {
        await deleteDocument("airline_requests", b.dataset.id);
        refreshCurrentRoute();
      }
    };
  });
}

function openManualForm(existing, defaultCat = "manual") {
  const initHtml = existing?.content
    ? (looksLikeHtml(existing.content)
      ? sanitizeRichHtml(existing.content)
      : existing.content.split(/\r?\n/).map((l) => `<p>${l ? esc(l) : "<br>"}</p>`).join(""))
    : "<p><br></p>";

  openModal(existing ? "매뉴얼 수정" : "새 매뉴얼/규정 등록", `
    <form id="manual-edit-form">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <div class="form-group">
          <label>카테고리</label>
          <select id="mf-cat">
            <option value="manual" ${(existing?.category || defaultCat) === "manual" ? "selected" : ""}>업무 매뉴얼</option>
            <option value="airline" ${(existing?.category || defaultCat) === "airline" ? "selected" : ""}>항공사별 규정</option>
            <option value="special" ${(existing?.category || defaultCat) === "special" ? "selected" : ""}>특수화물 / 서식</option>
            <option value="contact" ${(existing?.category || defaultCat) === "contact" ? "selected" : ""}>연락처 / 링크</option>
          </select>
        </div>
        <div class="form-group">
          <label>항공사 2코드 (전체 공용은 ALL)</label>
          <input type="text" id="mf-code" value="${esc(existing?.airlineCode || "ALL")}" required style="text-transform:uppercase;" />
        </div>
      </div>
      <div class="form-group">
        <label>제목</label>
        <input type="text" id="mf-title" value="${esc(existing?.title || "")}" required />
      </div>
      <div class="form-group">
        <label>한 줄 요약</label>
        <input type="text" id="mf-summary" value="${esc(existing?.summary || "")}" />
      </div>
      <div class="form-group">
        <label>본문 내용 (엑셀·구글시트 표 Ctrl+V, 캡처 그림 Ctrl+V, 파일 첨부 모두 지원)</label>
        <div class="rich-toolbar">
          <button type="button" data-cmd="bold" title="굵게"><strong>B</strong></button>
          <button type="button" data-cmd="italic" title="기울임"><em>I</em></button>
          <button type="button" data-cmd="underline" title="밑줄"><u>U</u></button>
          <button type="button" data-cmd="formatBlock" data-val="H3" title="제목">제목</button>
          <button type="button" data-cmd="insertUnorderedList" title="글머리 기호">• 목록</button>
          <button type="button" data-cmd="insertOrderedList" title="번호 목록">1. 목록</button>
          <button type="button" id="rt-add-table" title="빈 표 추가">📊 표 추가</button>
          <button type="button" id="rt-paste-tsv" title="엑셀/시트 표 텍스트 변환">📋 엑셀표 변환</button>
          <label class="rt-file-btn" title="그림/도표 이미지 삽입">
            🖼 그림/도표
            <input type="file" id="rt-img-file" accept="image/*" class="hidden" />
          </label>
          <button type="button" data-cmd="insertHorizontalRule" title="구분선">— 선</button>
          <button type="button" data-cmd="removeFormat" title="서식 지우기">지우기</button>
        </div>
        <div id="mf-editor" class="rich-editor" contenteditable="true">${initHtml}</div>
        <div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">
          ※ 엑셀/스프레드시트에서 복사해 바로 Ctrl+V 하거나, 화면 캡처 이미지를 Ctrl+V 하면 자동 압축 삽입됩니다.
        </div>
      </div>
      <div class="form-group">
        <label>참고 링크 / Google Drive PDF URL (선택)</label>
        <input type="url" id="mf-link" value="${esc(existing?.linkUrl || "")}" placeholder="https://drive.google.com/..." />
      </div>
      <button type="submit" class="btn btn-sky">저장</button>
    </form>
  `);

  const editor = document.getElementById("mf-editor");

  const insertHtmlAtCursor = (htmlStr) => {
    editor.focus();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      const el = document.createElement("div");
      el.innerHTML = htmlStr;
      const frag = document.createDocumentFragment();
      let lastNode = null;
      while (el.firstChild) {
        lastNode = frag.appendChild(el.firstChild);
      }
      range.insertNode(frag);
      if (lastNode) {
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } else {
      editor.insertAdjacentHTML("beforeend", htmlStr);
    }
  };

  document.querySelectorAll(".rich-toolbar [data-cmd]").forEach((btn) => {
    btn.onclick = () => {
      editor.focus();
      document.execCommand(btn.dataset.cmd, false, btn.dataset.val || null);
    };
  });

  document.getElementById("rt-add-table").onclick = () => {
    const rows = Math.min(20, Math.max(1, parseInt(prompt("행 개수 (예: 4)", "4") || "0", 10)));
    const cols = Math.min(12, Math.max(1, parseInt(prompt("열 개수 (예: 4)", "4") || "0", 10)));
    if (!rows || !cols) return;
    let html = `<table class="rich-table"><tbody>`;
    for (let r = 0; r < rows; r++) {
      html += "<tr>";
      for (let c = 0; c < cols; c++) {
        html += r === 0 ? `<th>항목 ${c + 1}</th>` : `<td>&nbsp;</td>`;
      }
      html += "</tr>";
    }
    html += `</tbody></table><p><br></p>`;
    insertHtmlAtCursor(html);
  };

  document.getElementById("rt-paste-tsv").onclick = () => {
    const raw = prompt("엑셀이나 Google 스프레드시트에서 복사한 표 데이터를 붙여넣으세요:");
    if (raw) insertHtmlAtCursor(tsvToHtmlTable(raw));
  };

  document.getElementById("rt-img-file").onchange = async (e) => {
    const files = Array.from(e.target.files || []);
    for (const f of files) {
      try {
        const dataUrl = await compressImageToDataUrl(f);
        insertHtmlAtCursor(`<p><img src="${dataUrl}" alt="${esc(f.name)}" /></p>`);
      } catch (err) {
        alert("이미지 삽입 오류: " + err.message);
      }
    }
    e.target.value = "";
  };

  // 에디터 내 Ctrl+V 처리 (캡처 이미지 / 엑셀 HTML 표 / TSV 표)
  editor.addEventListener("paste", async (e) => {
    const cd = e.clipboardData;
    if (!cd) return;

    const imgItem = Array.from(cd.items || []).find((it) => it.type.startsWith("image/"));
    if (imgItem) {
      e.preventDefault();
      const blob = imgItem.getAsFile();
      if (blob) {
        try {
          const dataUrl = await compressImageToDataUrl(blob);
          insertHtmlAtCursor(`<p><img src="${dataUrl}" alt="첨부 도표" /></p>`);
        } catch (err) {
          alert("이미지 붙여넣기 실패: " + err.message);
        }
      }
      return;
    }

    const htmlData = cd.getData("text/html");
    if (htmlData && /<table\b/i.test(htmlData)) {
      e.preventDefault();
      const clean = sanitizeRichHtml(htmlData);
      insertHtmlAtCursor(clean + "<p><br></p>");
      return;
    }

    const plain = cd.getData("text/plain");
    if (plain && plain.includes("\t") && plain.includes("\n")) {
      e.preventDefault();
      insertHtmlAtCursor(tsvToHtmlTable(plain));
    }
  });

  document.getElementById("manual-edit-form").onsubmit = async (e) => {
    e.preventDefault();
    const cleaned = sanitizeRichHtml(editor.innerHTML).trim();
    if (!stripHtml(cleaned) && !/<img\b/i.test(cleaned)) {
      alert("본문 내용을 입력하세요.");
      return;
    }
    if (new Blob([cleaned]).size > 900000) {
      alert("첨부 이미지 용량이 너무 큽니다(900KB 초과). 이미지 수를 줄이거나 링크 URL을 이용해 주세요.");
      return;
    }
    await saveDocument("manuals", existing?.id, {
      category: document.getElementById("mf-cat").value,
      airlineCode: document.getElementById("mf-code").value.trim().toUpperCase(),
      title: document.getElementById("mf-title").value.trim(),
      summary: document.getElementById("mf-summary").value.trim(),
      content: cleaned,
      linkUrl: document.getElementById("mf-link").value.trim(),
      updatedAt: new Date().toISOString().slice(0, 10)
    });
    closeModal();
    refreshCurrentRoute();
  };
}

function openRequestForm(existing) {
  openModal(existing ? "항공사 메일 요청 수정" : "항공사 메일 요청 등록", `
    <form id="req-edit-form">
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px;">
        <div class="form-group">
          <label>항공사 코드</label>
          <input type="text" id="rf-code" value="${esc(existing?.airlineCode || "")}" placeholder="CV, K4, TK..." required style="text-transform:uppercase;" />
        </div>
        <div class="form-group">
          <label>상태</label>
          <select id="rf-status">
            <option value="진행중" ${existing?.status === "진행중" ? "selected" : ""}>진행중</option>
            <option value="기간한정" ${existing?.status === "기간한정" ? "selected" : ""}>기간한정</option>
            <option value="종료" ${existing?.status === "종료" ? "selected" : ""}>종료</option>
          </select>
        </div>
        <div class="form-group">
          <label>적용 기간</label>
          <input type="text" id="rf-period" value="${esc(existing?.period || "별도 공지 시까지")}" />
        </div>
      </div>
      <div class="form-group">
        <label>요청 제목</label>
        <input type="text" id="rf-title" value="${esc(existing?.title || "")}" required />
      </div>
      <div class="form-group">
        <label>이메일 요청 본문</label>
        <textarea id="rf-content" style="min-height:140px;" required>${esc(existing?.content || "")}</textarea>
      </div>
      <button type="submit" class="btn btn-sky">저장</button>
    </form>
  `);
  document.getElementById("req-edit-form").onsubmit = async (e) => {
    e.preventDefault();
    await saveDocument("airline_requests", existing?.id, {
      airlineCode: document.getElementById("rf-code").value.trim().toUpperCase(),
      status: document.getElementById("rf-status").value,
      period: document.getElementById("rf-period").value.trim(),
      title: document.getElementById("rf-title").value.trim(),
      content: document.getElementById("rf-content").value.trim(),
      updatedAt: new Date().toISOString().slice(0, 10)
    });
    closeModal();
    refreshCurrentRoute();
  };
}