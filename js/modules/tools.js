import { APP_CONFIG, TOOL_SUBTABS } from "../config.js";
import { fetchCollection, saveDocument, deleteDocument, isAdminUser, getCurrentIdToken } from "../firebase-service.js";
import { DEFAULT_VINYL_CRITERIA, DEFAULT_LINKS } from "../data-defaults.js";
import { openModal, closeModal, refreshCurrentRoute } from "../router.js";

export async function render(container, params = {}) {
  const sub = params.sub || "vinyl";

  container.innerHTML = `
    <div class="breadcrumb">홈 / 유용한 링크·서식 / ${TOOL_SUBTABS.find((t) => t.id === sub)?.label || ""}</div>
    <div class="page-header">
      <h2>현장 도구 및 유용한 링크/서식</h2>
    </div>

    <div class="sub-tabs">
      ${TOOL_SUBTABS.map((t) =>
        `<button type="button" class="sub-tab ${sub === t.id ? "active" : ""}" data-tsub="${t.id}">${t.label}</button>`
      ).join("")}
    </div>

    <div id="tools-sub-body"></div>
  `;

  container.querySelectorAll("[data-tsub]").forEach((b) => {
    b.onclick = () => render(container, { sub: b.dataset.tsub });
  });

  const body = document.getElementById("tools-sub-body");
  if (sub === "vinyl") await renderVinylCalculator(body);
  else if (sub === "calc") renderWorkCalculator(body);
  else if (sub === "ai") renderAiAssistant(body);
  else await renderLinksTab(body);
}

// =========================================================================
// 1. 비닐 사용량 계산기 (Vinyl.py 1:1 이식 + 관리자 기준 추가/삭제)
// =========================================================================
async function renderVinylCalculator(body) {
  const docs = await fetchCollection("vinyl_criteria", []);
  const criteria = { ...DEFAULT_VINYL_CRITERIA };
  docs.forEach((d) => { if (d.airlineName && d.rules) criteria[d.airlineName] = d.rules; });

  const admin = isAdminUser();
  const airlines = Object.keys(criteria);

  body.innerHTML = `
    <div class="tool-grid" style="grid-template-columns:1fr 1fr;">
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h4 style="margin:0; border:none; padding:0;">✈ 항공사별 비닐 사용량 산출</h4>
          ${admin ? `<button type="button" class="btn btn-outline btn-sm" id="btn-add-vinyl-rule">+ 기준 추가/수정</button>` : ""}
        </div>

        <div class="form-group">
          <label>1. 항공사 선택</label>
          <select id="vn-airline">${airlines.map((a) => `<option value="${a}">${a}</option>`).join("")}</select>
        </div>

        <div class="form-group">
          <label>2. 날씨 선택</label>
          <div style="display:flex; gap:18px;">
            <label><input type="radio" name="vn-weather" value="일반" checked /> 일반</label>
            <label><input type="radio" name="vn-weather" value="우기" /> 우기</label>
          </div>
        </div>

        <div class="form-group">
          <label>3. PLT / CNTR 수량 입력</label>
          <div id="vn-deck-inputs" style="display:flex; flex-direction:column; gap:8px;"></div>
        </div>

        <button type="button" class="btn btn-sky btn-full" id="vn-calc-btn">비닐 사용량 계산하기</button>
      </div>

      <div class="card">
        <h4>4. 계산 결과</h4>
        <pre id="vn-result" style="background:#F8FAFC; border:1px solid var(--border); border-radius:4px; padding:14px; min-height:260px; font-family:monospace; font-size:13.5px; margin:0; white-space:pre-wrap;">수량을 입력하고 계산 버튼을 눌러주세요.</pre>
      </div>
    </div>
  `;

  const renderInputs = () => {
    const airline = document.getElementById("vn-airline").value;
    const decks = Object.keys(criteria[airline]?.["일반"] || {});
    document.getElementById("vn-deck-inputs").innerHTML = decks.map((d) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <span style="font-size:13.5px; font-weight:600; color:var(--text-sub);">${d}</span>
        <input type="number" min="0" value="0" data-deck="${d}" class="vn-qty" style="width:120px; padding:6px 8px; border:1px solid var(--border); border-radius:4px; text-align:right;" />
      </div>
    `).join("");
  };

  const getSizeArea = (sizeStr) => {
    const parts = sizeStr.split("*");
    if (parts.length < 2) return 0;
    return (parseFloat(parts[0]) || 0) * (parseFloat(parts[1]) || 0);
  };

  const calculate = () => {
    const airline = document.getElementById("vn-airline").value;
    const weather = document.querySelector('input[name="vn-weather"]:checked').value;
    const totalUsage = {};

    document.querySelectorAll(".vn-qty").forEach((inp) => {
      const count = parseInt(inp.value, 10) || 0;
      if (count <= 0) return;
      const rules = criteria[airline]?.[weather]?.[inp.dataset.deck];
      if (!rules) return;

      const [bSize, bQty] = rules.BASE;
      if (bQty > 0) totalUsage[bSize] = (totalUsage[bSize] || 0) + bQty * count;

      const [cSize, cQty] = rules.COVER;
      if (cQty > 0) totalUsage[cSize] = (totalUsage[cSize] || 0) + cQty * count;
    });

    const out = [
      `■ 선택 조건: ${airline} / 날씨: ${weather}`,
      "----------------------------------------",
      `${"[비닐 SIZE]".padEnd(20, " ")}[사용 수량(장)]`,
      "----------------------------------------"
    ];
    const keys = Object.keys(totalUsage).sort((a, b) => getSizeArea(b) - getSizeArea(a));
    if (keys.length === 0) out.push("입력된 수량이 없거나 계산할 항목이 없습니다.");
    else keys.forEach((s) => out.push(` ${s.padEnd(22, " ")}${totalUsage[s]} 장`));

    document.getElementById("vn-result").textContent = out.join("\n");
  };

  renderInputs();
  document.getElementById("vn-airline").onchange = renderInputs;
  document.getElementById("vn-calc-btn").onclick = calculate;

  document.getElementById("btn-add-vinyl-rule")?.addEventListener("click", () => {
    openModal("비닐 기준 추가/수정 (JSON)", `
      <p style="font-size:12.5px; color:var(--text-muted); margin-top:0;">예시 형식대로 일반/우기 BASE·COVER 규격을 입력하세요.</p>
      <form id="vn-admin-form">
        <div class="form-group"><label>항공사 표기명</label><input type="text" id="vna-name" placeholder="예: LH ( Lufthansa Cargo )" required /></div>
        <div class="form-group"><label>기준 JSON</label>
          <textarea id="vna-json" style="font-family:monospace; min-height:180px;" required>{\n  "일반": { "MAIN DECK": { "BASE": ["6 * 6", 1], "COVER": ["7 * 7.5", 1] } },\n  "우기": { "MAIN DECK": { "BASE": ["6 * 6", 1], "COVER": ["7 * 7.5", 2] } }\n}</textarea>
        </div>
        <button type="submit" class="btn btn-sky">저장</button>
      </form>
    `);
    document.getElementById("vn-admin-form").onsubmit = async (e) => {
      e.preventDefault();
      try {
        const name = document.getElementById("vna-name").value.trim();
        const rules = JSON.parse(document.getElementById("vna-json").value);
        await saveDocument("vinyl_criteria", name.replace(/[^a-zA-Z0-9]/g, "_"), { airlineName: name, rules });
        closeModal();
        refreshCurrentRoute();
      } catch (err) {
        alert("JSON 형식을 확인해 주세요: " + err.message);
      }
    };
  });
}

// =========================================================================
// 2. 통합 업무 계산기 (calculator 261105.py 1:1 이식)
// =========================================================================
// =========================================================================
// 2. 통합 업무 계산기 (calculator 261105.py 1:1 이식)
// =========================================================================
function renderWorkCalculator(body) {
  const MU_ROWS = 8; // 동방항공 MU5050 행 수 (01~08)

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <strong style="color:var(--navy); font-size:15px;">✈ ${APP_CONFIG.companyName} · Loadmaster 통합 업무 계산기</strong>
      <button type="button" class="btn btn-danger btn-sm" id="wc-master-clear">전체 프로그램 초기화</button>
    </div>

    <div class="tool-grid" style="grid-template-columns:repeat(auto-fit, minmax(290px, 1fr));">
      <!-- 패널 1: 단위 및 시간 변환 -->
      <div class="card">
        <h4>단위 및 시간 변환</h4>
        <div class="form-group">
          <label>센티미터 (cm) ⇄ 인치 (in)</label>
          <div style="display:flex; gap:8px; align-items:center;">
            <input type="number" id="u-cm" placeholder="cm" step="any" style="min-width:0;" /> <span>⇄</span>
            <input type="number" id="u-in" placeholder="in" step="any" style="min-width:0;" />
          </div>
        </div>
        <div class="form-group">
          <label>킬로그램 (kg) ⇄ 파운드 (lb)</label>
          <div style="display:flex; gap:8px; align-items:center;">
            <input type="number" id="u-kg" placeholder="kg" step="any" style="min-width:0;" /> <span>⇄</span>
            <input type="number" id="u-lb" placeholder="lb" step="any" style="min-width:0;" />
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label>LOCAL TIME (KST) ⇄ ZULU TIME (UTC ±9h, 시:분)</label>
          <div style="display:flex; gap:8px; align-items:center;">
            <input type="text" id="u-kst" placeholder="14:30" style="min-width:0;" /> <span>⇄</span>
            <input type="text" id="u-utc" placeholder="05:30" style="min-width:0;" />
          </div>
        </div>
      </div>

      <!-- 패널 2: 일반 계산기 (히스토리 4줄 클릭 재사용) -->
      <div class="card">
        <h4>계산기 (이전 식 클릭 재입력)</h4>
        <div id="wc-hist" class="calc-history"></div>
        <input type="text" id="wc-expr" placeholder="식 입력 (예: 120*4+30)" style="width:100%; padding:8px; border:1px solid var(--border); border-radius:4px; margin-bottom:6px;" />
        <input type="text" id="wc-res" readonly placeholder="결과 값" style="width:100%; padding:8px; border:1px solid var(--border); border-radius:4px; background:#F8FAFC; font-weight:700; text-align:right;" />
        <div class="calc-pad" id="wc-pad">
          <button data-k="7">7</button><button data-k="8">8</button><button data-k="9">9</button><button class="op" data-k="/">/</button>
          <button data-k="4">4</button><button data-k="5">5</button><button data-k="6">6</button><button class="op" data-k="*">*</button>
          <button data-k="1">1</button><button data-k="2">2</button><button data-k="3">3</button><button class="op" data-k="-">-</button>
          <button class="clr" data-k="C">C</button><button data-k="0">0</button><button class="eq" data-k="=">=</button><button class="op" data-k="+">+</button>
        </div>
      </div>

      <!-- 패널 3: MULTI CBM CALCULATOR -->
      <div class="card">
        <h4>MULTI CBM CALCULATOR</h4>
        <div id="cbm-list" style="background:#F8FAFC; border:1px solid var(--border); border-radius:4px; padding:8px; height:120px; overflow-y:auto; font-size:12.5px; font-family:monospace; margin-bottom:8px;"></div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px;">
          <input type="number" id="cbm-w" class="cbm-input" min="0" placeholder="가로 W (cm)" />
          <input type="number" id="cbm-l" class="cbm-input" min="0" placeholder="세로 L (cm)" />
          <input type="number" id="cbm-h" class="cbm-input" min="0" placeholder="높이 H (cm)" />
          <input type="number" id="cbm-q" class="cbm-input" min="1" placeholder="수량 (기본 1)" />
        </div>
        <div style="display:flex; gap:6px; margin-bottom:8px;">
          <button type="button" class="btn btn-sky btn-sm" id="cbm-add" style="flex:1;">리스트 추가 (Enter)</button>
          <button type="button" class="btn btn-navy btn-sm" id="cbm-total" style="flex:1;">최종 합산 (=)</button>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1.35fr; gap:6px; margin-bottom:8px;">
          <input type="text" id="cbm-ttl-qty" class="cbm-input" readonly placeholder="TTL 수량" style="text-align:right; font-weight:700;" />
          <input type="text" id="cbm-ttl-res" class="cbm-input" readonly placeholder="최종 CBM (올림)" style="text-align:right; font-weight:700; color:var(--sky); background:#F0F7FF;" />
        </div>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn btn-danger btn-sm" id="cbm-clear" style="flex:1;">CBM 초기화</button>
          <button type="button" class="btn btn-outline btn-sm" id="cbm-print" style="flex:1;">CBM 인쇄</button>
        </div>
      </div>

      <!-- 패널 4: 동방항공 MU5050 전용 (8행) -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <h4 style="margin:0; border:none; padding:0;">동방항공 MU5050 전용</h4>
          <button type="button" class="btn btn-outline btn-sm" id="mu-clear">표 초기화</button>
        </div>
        <div class="table-wrap">
          <table class="data-table mu-table">
            <thead>
              <tr>
                <th style="width:34px;">No</th>
                <th>Weight</th>
                <th>검수 CBM</th>
                <th style="width:58px;">수정 CBM</th>
              </tr>
            </thead>
            <tbody id="mu-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  // --- 단위 & 시간 변환 ---
  const cmEl = document.getElementById("u-cm"), inEl = document.getElementById("u-in");
  const kgEl = document.getElementById("u-kg"), lbEl = document.getElementById("u-lb");
  const kstEl = document.getElementById("u-kst"), utcEl = document.getElementById("u-utc");

  cmEl.oninput = () => { inEl.value = cmEl.value === "" ? "" : (parseFloat(cmEl.value) / 2.54).toFixed(2); };
  inEl.oninput = () => { cmEl.value = inEl.value === "" ? "" : (parseFloat(inEl.value) * 2.54).toFixed(2); };
  kgEl.oninput = () => { lbEl.value = kgEl.value === "" ? "" : (parseFloat(kgEl.value) * 2.20462).toFixed(2); };
  lbEl.oninput = () => { kgEl.value = lbEl.value === "" ? "" : (parseFloat(lbEl.value) / 2.20462).toFixed(2); };

  const parseHM = (s) => {
    const p = s.trim().split(":");
    if (p.length !== 2) return null;
    const h = parseInt(p[0], 10), m = parseInt(p[1], 10);
    return (h >= 0 && h < 24 && m >= 0 && m < 60) ? [h, m] : null;
  };
  kstEl.oninput = () => {
    const hm = parseHM(kstEl.value);
    if (hm) utcEl.value = `${String((hm[0] - 9 + 24) % 24).padStart(2, "0")}:${String(hm[1]).padStart(2, "0")}`;
  };
  utcEl.oninput = () => {
    const hm = parseHM(utcEl.value);
    if (hm) kstEl.value = `${String((hm[0] + 9) % 24).padStart(2, "0")}:${String(hm[1]).padStart(2, "0")}`;
  };

  // --- 일반 계산기 ---
  let calcHistory = [];
  let lastVal = "";
  let justCalc = false;
  const exprEl = document.getElementById("wc-expr");
  const resEl = document.getElementById("wc-res");
  const histEl = document.getElementById("wc-hist");

  const renderHist = () => {
    histEl.innerHTML = calcHistory.map((h, i) =>
      `<div class="calc-hist-line" data-idx="${i}">${h.expr}=${h.res}</div>`
    ).join("");
    histEl.querySelectorAll(".calc-hist-line").forEach((el) => {
      el.onclick = () => {
        const picked = calcHistory[Number(el.dataset.idx)].res;
        exprEl.value = picked;
        resEl.value = picked;
        justCalc = false;
      };
    });
  };
  const evalExpr = () => {
    try {
      const raw = exprEl.value.trim();
      if (!raw || !/^[0-9+\-*/().\s]+$/.test(raw)) { resEl.value = "오류"; return; }
      const val = Function(`"use strict"; return (${raw})`)();
      const str = Number.isInteger(val) ? String(val) : String(Number(val.toFixed(2)));
      resEl.value = str;
      calcHistory.push({ expr: raw, res: str });
      if (calcHistory.length > 4) calcHistory.shift();
      lastVal = str;
      justCalc = true;
      exprEl.value = "";
      renderHist();
    } catch {
      resEl.value = "오류";
    }
  };

  document.querySelectorAll("#wc-pad button").forEach((b) => {
    b.onclick = () => {
      const ch = b.dataset.k;
      if (ch === "C") { calcHistory = []; lastVal = ""; justCalc = false; exprEl.value = ""; resEl.value = ""; renderHist(); }
      else if (ch === "=") evalExpr();
      else {
        if (justCalc) {
          justCalc = false;
          exprEl.value = ["+", "-", "*", "/"].includes(ch) ? lastVal + ch : ch;
        } else exprEl.value += ch;
      }
    };
  });
  exprEl.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); evalExpr(); } });

  // --- MULTI CBM ---
  let cbmItems = [], qtyItems = [], cbmLogs = [];
  const addCbm = () => {
    const w = parseInt(document.getElementById("cbm-w").value || "0", 10);
    const l = parseInt(document.getElementById("cbm-l").value || "0", 10);
    const h = parseInt(document.getElementById("cbm-h").value || "0", 10);
    const q = parseInt(document.getElementById("cbm-q").value || "1", 10) || 1;
    const itemCbm = (w * l * h * q) / 1000000;
    cbmItems.push(itemCbm);
    qtyItems.push(q);
    cbmLogs.push(`${w}x${l}x${h}cm (${q}개) -> ${itemCbm.toFixed(4)} CBM`);
    document.getElementById("cbm-list").innerHTML = cbmLogs.join("<br/>");
    ["cbm-w", "cbm-l", "cbm-h", "cbm-q"].forEach((id) => (document.getElementById(id).value = ""));
    document.getElementById("cbm-w").focus();
  };
  document.getElementById("cbm-add").onclick = addCbm;
  document.getElementById("cbm-q").addEventListener("keydown", (e) => { if (e.key === "Enter") addCbm(); });

  const totalCbmFn = () => {
    const ttlQty = qtyItems.reduce((a, b) => a + b, 0);
    const sumCbm = cbmItems.reduce((a, b) => a + b, 0);
    const rounded = Math.ceil(sumCbm * 10) / 10;
    document.getElementById("cbm-ttl-qty").value = ttlQty;
    document.getElementById("cbm-ttl-res").value = rounded.toFixed(2);
  };
  document.getElementById("cbm-total").onclick = totalCbmFn;

  const clearCbm = () => {
    cbmItems = []; qtyItems = []; cbmLogs = [];
    document.getElementById("cbm-list").innerHTML = "";
    ["cbm-w", "cbm-l", "cbm-h", "cbm-q", "cbm-ttl-qty", "cbm-ttl-res"].forEach((id) => (document.getElementById(id).value = ""));
  };
  document.getElementById("cbm-clear").onclick = clearCbm;

  document.getElementById("cbm-print").onclick = () => {
    totalCbmFn();
    const content = [
      `[${APP_CONFIG.companyName}] CBM 누적 리스트 및 최종 합산`,
      "========================================",
      ...cbmLogs,
      "----------------------------------------",
      `▶ TTL 수량: ${document.getElementById("cbm-ttl-qty").value} 개`,
      `▶ 최종 누적 CBM (올림적용): ${document.getElementById("cbm-ttl-res").value} CBM`,
      "========================================"
    ].join("\n");
    document.getElementById("print-area").textContent = content;
    window.print();
  };

  // --- 동방항공 MU5050 전용 8행 ---
  const muBody = document.getElementById("mu-tbody");
  muBody.innerHTML = Array.from({ length: MU_ROWS }, (_, i) => `
    <tr>
      <td>${String(i + 1).padStart(2, "0")}</td>
      <td><input type="number" step="any" class="mu-w" data-i="${i}" /></td>
      <td><input type="number" step="any" class="mu-c" data-i="${i}" /></td>
      <td class="mu-out" id="mu-out-${i}" style="font-weight:700; color:var(--danger);">-</td>
    </tr>
  `).join("");

  const calcMuRow = (idx) => {
    const wVal = document.querySelector(`.mu-w[data-i="${idx}"]`).value.trim();
    const cVal = document.querySelector(`.mu-c[data-i="${idx}"]`).value.trim();
    const outEl = document.getElementById(`mu-out-${idx}`);
    if (!wVal || !cVal) { outEl.textContent = "-"; return; }
    const w = parseFloat(wVal), c = parseFloat(cVal);
    if (!c) { outEl.textContent = "0 불가"; return; }
    const ratio = w / c;
    const ceil1 = (v) => Math.ceil(v * 10) / 10;
    const res = ratio < 160 ? ceil1(w / 160) : ratio <= 180 ? c : ceil1(w / 180);
    outEl.textContent = res.toFixed(1);
  };
  muBody.querySelectorAll("input").forEach((inp) => {
    inp.oninput = () => calcMuRow(inp.dataset.i);
  });

  const clearMu = () => {
    muBody.querySelectorAll("input").forEach((inp) => (inp.value = ""));
    for (let i = 0; i < MU_ROWS; i++) document.getElementById(`mu-out-${i}`).textContent = "-";
  };
  document.getElementById("mu-clear").onclick = clearMu;
  document.getElementById("wc-master-clear").onclick = () => {
    clearCbm(); clearMu();
    calcHistory = []; lastVal = ""; justCalc = false; exprEl.value = ""; resEl.value = ""; renderHist();
    [cmEl, inEl, kgEl, lbEl, kstEl, utcEl].forEach((el) => (el.value = ""));
  };
}

// =========================================================================
// 3. AI PDF 매뉴얼 검색 (GAS 중계기 + Firebase 토큰 검증)
// =========================================================================
function renderAiAssistant(body) {
  body.innerHTML = `
    <div class="card">
      <h4>🤖 Google Drive PDF 매뉴얼 AI 검색 (Gemini)</h4>
      <p style="font-size:13px; color:var(--text-sub); margin-top:0;">
        구글 드라이브 매뉴얼 폴더에 저장된 PDF를 기반으로 답변합니다. (약 3~6초 소요 · 근거 파일명 함께 표시)
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
        <input type="text" id="ai-airline" placeholder="항공사 2코드 (예: CV, LH / 전체는 공란)" style="width:220px; padding:9px; border:1px solid var(--border); border-radius:4px; text-transform:uppercase;" />
        <input type="text" id="ai-question" placeholder="질문을 입력하세요 (예: CV ELI 리튬배터리 탑재 기준 알려줘)" style="flex:1; min-width:240px; padding:9px; border:1px solid var(--border); border-radius:4px;" />
        <button type="button" class="btn btn-sky" id="ai-ask-btn">AI 질의</button>
      </div>
      <div id="ai-answer-box" style="background:#F8FAFC; border:1px solid var(--border); border-radius:4px; padding:14px; min-height:180px; white-space:pre-line; font-size:13.5px;">질문을 입력하면 구글 드라이브 PDF에서 관련 규정을 찾아 답변합니다.</div>
    </div>
  `;

  document.getElementById("ai-ask-btn").onclick = async () => {
    const question = document.getElementById("ai-question").value.trim();
    const airlineCode = document.getElementById("ai-airline").value.trim().toUpperCase();
    const outBox = document.getElementById("ai-answer-box");

    if (!question) return;
    if (!APP_CONFIG.gasAiProxyUrl) {
      outBox.textContent = "설정 안내: js/config.js의 gasAiProxyUrl에 배포된 Google Apps Script 웹 앱 URL을 먼저 입력해 주세요.";
      return;
    }
    const idToken = await getCurrentIdToken();
    if (!idToken) {
      outBox.textContent = "보안 안내: AI 중계기는 Firebase 실서버 로그인 상태에서만 토큰 검증 후 호출할 수 있습니다.";
      return;
    }

    outBox.textContent = "구글 드라이브 PDF 문서를 확인하며 답변 생성 중... (약 3~6초)";
    try {
      const res = await fetch(APP_CONFIG.gasAiProxyUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ idToken, airlineCode, question })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      const sources = (data.sources || []).length ? `\n\n📎 참고한 PDF 파일: ${data.sources.join(", ")}` : "";
      outBox.textContent = (data.answer || "답변 없음") + sources;
    } catch (err) {
      outBox.textContent = `호출 오류: ${err.message}`;
    }
  };
}

// =========================================================================
// 4. 링크 / 서식 모음
// =========================================================================
async function renderLinksTab(body) {
  const links = await fetchCollection("useful_links", DEFAULT_LINKS);
  const admin = isAdminUser();

  body.innerHTML = `
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h4 style="margin:0; border:none; padding:0;">🔗 유용한 링크 및 서식 모음</h4>
        ${admin ? `<button type="button" class="btn btn-sky btn-sm" id="btn-add-link">+ 링크 추가</button>` : ""}
      </div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${links.map((l) => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border:1px solid var(--border-light); border-radius:4px; gap:10px;">
            <div>
              <a href="${l.url}" target="_blank" rel="noopener" style="font-weight:700; color:var(--navy);">${l.title} ↗</a>
              <div style="font-size:12.5px; color:var(--text-muted);">${l.desc || l.url}</div>
            </div>
            ${admin ? `<button type="button" class="btn btn-danger btn-sm btn-del-link" data-id="${l.id}">삭제</button>` : ""}
          </div>
        `).join("")}
      </div>
    </div>
  `;

  document.getElementById("btn-add-link")?.addEventListener("click", () => {
    openModal("링크/서식 추가", `
      <form id="link-add-form">
        <div class="form-group"><label>제목</label><input type="text" id="ln-title" required /></div>
        <div class="form-group"><label>URL</label><input type="url" id="ln-url" required placeholder="https://..." /></div>
        <div class="form-group"><label>설명</label><input type="text" id="ln-desc" /></div>
        <button type="submit" class="btn btn-sky">저장</button>
      </form>
    `);
    document.getElementById("link-add-form").onsubmit = async (e) => {
      e.preventDefault();
      await saveDocument("useful_links", null, {
        title: document.getElementById("ln-title").value.trim(),
        url: document.getElementById("ln-url").value.trim(),
        desc: document.getElementById("ln-desc").value.trim()
      });
      closeModal();
      refreshCurrentRoute();
    };
  });

  body.querySelectorAll(".btn-del-link").forEach((b) => {
    b.onclick = async () => {
      await deleteDocument("useful_links", b.dataset.id);
      refreshCurrentRoute();
    };
  });
}