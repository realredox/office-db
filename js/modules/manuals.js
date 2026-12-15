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
    const matchKw = !keyword || `${m.title} ${m.summary} ${m.content} ${m.airlineCode}`.toLowerCase().includes(keyword);
    return matchTab && matchCode && matchKw;
  });

  const filteredRequests = requests.filter((r) => {
    const matchCode = !filterCode || (r.airlineCode || "").toUpperCase().includes(filterCode);
    const matchKw = !keyword || `${r.title} ${r.content} ${r.airlineCode}`.toLowerCase().includes(keyword);
    return matchCode && matchKw;
  });

  // Notice 탭에서는 전체(종료 포함) 표시, 규정/전체보기 상단 배너에서는 유효한 건만 1줄 요약 표시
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
      <input type="text" id="m-filter-code" value="${filterCode}" placeholder="항공사 2코드 (예: CV, K4)" style="width:160px; padding:8px; border:1px solid var(--border); border-radius:4px; text-transform:uppercase;" />
      <input type="text" id="m-filter-kw" value="${params.keyword || ""}" placeholder="키워드 검색 (ELI, MAG, RMD, Build-up 등)" style="flex:1; min-width:200px; padding:8px; border:1px solid var(--border); border-radius:4px;" />
      <button type="button" class="btn btn-navy" id="btn-m-search">필터 적용</button>
    </div>

    ${showBanner ? `
      <div class="alert-banner">
        <strong>📩 항공사 수시 메일 요청 (${activeOnlyRequests.length}건 유효)</strong>
        <div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;">
          ${bannerRequests.map((r) => isNoticeTab ? `
            <div style="background:#fff; border:1px solid var(--border-light); padding:10px 12px; border-radius:4px; display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
              <div style="flex:1; min-width:240px;">
                <span class="badge badge-code">${r.airlineCode}</span>
                <span class="badge ${r.status === "진행중" ? "badge-active" : r.status === "기간한정" ? "badge-temp" : "badge-expired"}">${r.status}</span>
                <strong>${r.title}</strong> <span style="font-size:12px; color:var(--text-muted);">(${r.period || ""})</span>
                <div style="font-size:13px; color:var(--text-sub); margin-top:4px; white-space:pre-line;">${r.content}</div>
              </div>
              ${admin ? `
                <div style="display:flex; gap:6px;">
                  <button type="button" class="btn btn-outline btn-sm btn-edit-req" data-id="${r.id}">수정</button>
                  <button type="button" class="btn btn-danger btn-sm btn-del-req" data-id="${r.id}">삭제</button>
                </div>` : ""}
            </div>
          ` : `
            <div style="background:#fff; border:1px solid var(--border-light); padding:8px 12px; border-radius:4px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
              <div style="cursor:pointer; flex:1; min-width:220px;" class="btn-view-req" data-id="${r.id}">
                <span class="badge badge-code">${r.airlineCode}</span>
                <span class="badge ${r.status === "진행중" ? "badge-active" : "badge-temp"}">${r.status}</span>
                <strong>${r.title}</strong>
                <span style="font-size:12px; color:var(--text-muted);">(${r.period || ""})</span>
              </div>
              <button type="button" class="btn btn-outline btn-sm btn-view-req" data-id="${r.id}">내용보기</button>
            </div>
          `).join("")}
        </div>
      </div>
    ` : (isNoticeTab ? `<div class="card">조건에 맞는 항공사 메일 요청이 없습니다.</div>` : "")}

    ${activeTab !== "requests" ? `
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${filteredManuals.length === 0 ? `<div class="card">검색 조건에 맞는 매뉴얼이 없습니다.</div>` : filteredManuals.map((m) => `
          <div class="card" style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
            <div style="flex:1; min-width:240px; cursor:pointer;" class="btn-view-manual" data-id="${m.id}">
              <div style="display:flex; gap:6px; align-items:center; margin-bottom:4px;">
                <span class="badge badge-code">${m.airlineCode || "ALL"}</span>
                <span class="badge badge-pax">${TAB_LABELS[m.category] || m.category}</span>
                <span style="font-size:12px; color:var(--text-muted);">${m.updatedAt || ""}</span>
              </div>
              <div style="font-size:15.5px; font-weight:700; color:var(--navy);">${m.title}</div>
              <div style="font-size:13px; color:var(--text-sub); margin-top:3px;">${m.summary || ""}</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-sky btn-sm btn-view-manual" data-id="${m.id}">열람</button>
              ${admin ? `<button type="button" class="btn btn-outline btn-sm btn-edit-manual" data-id="${m.id}">수정</button>` : ""}
              ${admin ? `<button type="button" class="btn btn-danger btn-sm btn-del-manual" data-id="${m.id}">삭제</button>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    ` : ""}
  `;

  // 탭 전환 & 필터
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

  // 매뉴얼 상세 보기
  const openManualDetail = (m) => {
    openModal(`[${m.airlineCode || "ALL"}] ${m.title}`, `
      <p style="color:var(--text-muted); font-size:12.5px; margin-top:0;">최종 수정: ${m.updatedAt || "-"}</p>
      ${m.summary ? `<div style="background:#F1F5F9; padding:10px; border-radius:4px; margin-bottom:12px;"><strong>요약:</strong> ${m.summary}</div>` : ""}
      <div style="white-space:pre-line; line-height:1.65;">${m.content}</div>
      ${m.linkUrl ? `<div style="margin-top:14px;"><a href="${m.linkUrl}" target="_blank" rel="noopener" class="btn btn-sky btn-sm">첨부 문서 / Google Drive 열기</a></div>` : ""}
    `);
  };

  // 메일 요청 상세 보기 (규정/전체보기 배너에서 클릭 시)
  const openRequestDetail = (r) => {
    openModal(`[${r.airlineCode}] ${r.title}`, `
      <div style="display:flex; gap:8px; align-items:center; margin-bottom:12px; font-size:12.5px; color:var(--text-muted);">
        <span class="badge ${r.status === "진행중" ? "badge-active" : r.status === "기간한정" ? "badge-temp" : "badge-expired"}">${r.status}</span>
        <span>적용 기간: ${r.period || "-"}</span>
        <span>· 수정일: ${r.updatedAt || "-"}</span>
      </div>
      <div style="white-space:pre-line; line-height:1.65;">${r.content}</div>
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

  // 관리자 CRUD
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
          <input type="text" id="mf-code" value="${existing?.airlineCode || "ALL"}" required style="text-transform:uppercase;" />
        </div>
      </div>
      <div class="form-group">
        <label>제목</label>
        <input type="text" id="mf-title" value="${existing?.title || ""}" required />
      </div>
      <div class="form-group">
        <label>한 줄 요약</label>
        <input type="text" id="mf-summary" value="${existing?.summary || ""}" />
      </div>
      <div class="form-group">
        <label>본문 내용</label>
        <textarea id="mf-content" style="min-height:170px;" required>${existing?.content || ""}</textarea>
      </div>
      <div class="form-group">
        <label>참고 링크 / Google Drive PDF URL (선택)</label>
        <input type="url" id="mf-link" value="${existing?.linkUrl || ""}" placeholder="https://drive.google.com/..." />
      </div>
      <button type="submit" class="btn btn-sky">저장</button>
    </form>
  `);
  document.getElementById("manual-edit-form").onsubmit = async (e) => {
    e.preventDefault();
    await saveDocument("manuals", existing?.id, {
      category: document.getElementById("mf-cat").value,
      airlineCode: document.getElementById("mf-code").value.trim().toUpperCase(),
      title: document.getElementById("mf-title").value.trim(),
      summary: document.getElementById("mf-summary").value.trim(),
      content: document.getElementById("mf-content").value.trim(),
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
          <input type="text" id="rf-code" value="${existing?.airlineCode || ""}" placeholder="CV, K4, TK..." required style="text-transform:uppercase;" />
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
          <input type="text" id="rf-period" value="${existing?.period || "별도 공지 시까지"}" />
        </div>
      </div>
      <div class="form-group">
        <label>요청 제목</label>
        <input type="text" id="rf-title" value="${existing?.title || ""}" required />
      </div>
      <div class="form-group">
        <label>이메일 요청 본문</label>
        <textarea id="rf-content" style="min-height:140px;" required>${existing?.content || ""}</textarea>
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