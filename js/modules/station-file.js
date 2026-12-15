import { APP_CONFIG } from "../config.js";
import { fetchCollection, saveDocument, deleteDocument, isAdminUser } from "../firebase-service.js";
import { DEFAULT_EMAIL_REQUESTS } from "../data-defaults.js";
import { openModal, closeModal, refreshCurrentRoute } from "../router.js";

let cachedScheduleRows = [];
let cachedUpdatedAt = "";

function fmtTime(t) {
  const s = (t || "").trim();
  return /^\d{2}:\d{2}:\d{2}$/.test(s) ? s.slice(0, 5) : s;
}

// STATION FILE.xlsx CSV 또는 airpulse-db JSON(flight_db.json) 파싱 공용 함수
export function parseScheduleData(rawText) {
  const trimmed = (rawText || "").trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    const parsed = JSON.parse(trimmed);
    cachedUpdatedAt = parsed.updated_at || "";
    const arr = Array.isArray(parsed) ? parsed : (parsed.records || parsed.flights || parsed.data || []);
    return arr.map((r) => ({
      "일자": r["일자"] || r.date || "",
      "일자코드": r["일자코드"] || "",
      "항공사코드": r["항공사코드"] || r.airlineCode || r.code || "",
      "항공사명": r["항공사명"] || r.airlineName || "",
      "편명": r["편명"] || r.flightNo || "",
      "구분": r["구분"] || r.bound || "OUTBOUND",
      "여객/화물": r["여객/화물"] || r.type || "",
      "등록기호": r["등록기호"] || r.reg || "",
      "기종": r["기종"] || r.aircraft || "",
      "출발지": r["출발지"] || r.origin || "ICN",
      "도착지": r["도착지"] || r.dest || "",
      "STD/A": fmtTime(r["STD/A"] || r.std || ""),
      "ETD/A": fmtTime(r["ETD/A"] || r.etd || ""),
      "ATD/A": fmtTime(r["ATD/A"] || r.atd || ""),
      "주기장": r["주기장"] || r.stand || "",
      "현황": r["현황"] || r.status || "",
      "_is_cs": Boolean(r._is_cs)
    }));
  }

  cachedUpdatedAt = "";
  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim());
  const rows = [];
  for (const line of lines) {
    if (line.startsWith("--- START OF FILE") || line.startsWith("일자,항공사코드")) continue;
    const cols = line.split(",");
    if (cols.length < 11) continue;
    rows.push({
      "일자": (cols[0] || "").trim(),
      "일자코드": "",
      "항공사코드": (cols[1] || "").trim(),
      "항공사명": (cols[2] || "").trim(),
      "편명": (cols[3] || "").trim(),
      "구분": (cols[4] || "").trim(),
      "여객/화물": (cols[5] || "").trim(),
      "등록기호": (cols[6] || "").trim(),
      "기종": (cols[7] || "").trim(),
      "출발지": (cols[8] || "").trim(),
      "도착지": (cols[9] || "").trim(),
      "STD/A": fmtTime(cols[10] || ""),
      "ETD/A": fmtTime(cols[11] || ""),
      "ATD/A": fmtTime(cols[12] || ""),
      "주기장": (cols[13] || "").trim(),
      "현황": (cols[14] || "").trim(),
      "_is_cs": false
    });
  }
  return rows;
}

export async function loadAirpulseSchedule(forceRefresh = false) {
  if (!forceRefresh && cachedScheduleRows.length > 0) return cachedScheduleRows;
  if (!APP_CONFIG.airpulseScheduleUrl) return [];
  try {
    const res = await fetch(APP_CONFIG.airpulseScheduleUrl, { cache: "no-store" });
    if (!res.ok) return [];
    const text = await res.text();
    cachedScheduleRows = parseScheduleData(text);
    return cachedScheduleRows;
  } catch (err) {
    console.error("airpulse-db load error:", err);
    return [];
  }
}

export async function render(container, params = {}) {
  const [savedFiles, emailReqs] = await Promise.all([
    fetchCollection("station_files", []),
    fetchCollection("airline_requests", DEFAULT_EMAIL_REQUESTS)
  ]);

  const admin = isAdminUser();
  const savedMap = new Map(savedFiles.map((f) => [f.id, f]));

  container.innerHTML = `
    <div class="breadcrumb">홈 / Station File</div>
    <div class="page-header">
      <h2>Station File (외항기 Loadmaster 운항별 기록)</h2>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-sky" id="sf-btn-fetch">🔄 airpulse-db 스케줄 가져오기</button>
        <label class="btn btn-outline" style="margin:0;">
          📂 STATION FILE (CSV) 파일 열기
          <input type="file" id="sf-csv-file" accept=".csv,.txt" class="hidden" />
        </label>
        <button type="button" class="btn btn-outline" id="sf-btn-paste">📋 CSV 텍스트 붙여넣기</button>
        ${admin ? `<button type="button" class="btn btn-navy" id="sf-btn-manual-new">+ 수동 작성</button>` : ""}
      </div>
    </div>

    <!-- 필터 바 -->
    <div class="card" style="margin-bottom:16px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
      <select id="sf-day" style="padding:8px; border:1px solid var(--border); border-radius:4px;">
        <option value="ALL">전체 일자</option>
        <option value="오늘" selected>오늘</option>
        <option value="내일">내일</option>
        <option value="어제">어제</option>
      </select>
      <select id="sf-type" style="padding:8px; border:1px solid var(--border); border-radius:4px;">
        <option value="ALL">여객 + 화물</option>
        <option value="화물">화물기만</option>
        <option value="여객">여객기만</option>
      </select>
      <label style="font-size:13px; display:flex; align-items:center; gap:5px; cursor:pointer;">
        <input type="checkbox" id="sf-outbound-only" checked /> 출발편(수출)만
      </label>
      <label style="font-size:13px; display:flex; align-items:center; gap:5px; cursor:pointer;">
        <input type="checkbox" id="sf-no-cs" checked /> 코드쉐어 제외
      </label>
      <label style="font-size:13px; display:flex; align-items:center; gap:5px; cursor:pointer;">
        <input type="checkbox" id="sf-foreign-only" checked /> 외항기만 (KE/OZ 제외)
      </label>
      <input type="text" id="sf-search" placeholder="항공사코드 / 편명 / 기종 / 목적지 검색" style="flex:1; min-width:190px; padding:8px; border:1px solid var(--border); border-radius:4px;" />
      <span id="sf-count" style="font-size:12.5px; color:var(--text-muted);"></span>
    </div>

    <!-- 저장된 Station File 목록 -->
    <div class="card" style="margin-bottom:18px;">
      <h4>📌 저장된 Station File 기록 (${savedFiles.length}건)</h4>
      ${savedFiles.length === 0 ? `<p style="font-size:13px; color:var(--text-muted); margin:0;">아직 작성된 Station File이 없습니다. 아래 스케줄에서 편명을 선택해 작성하세요.</p>` : `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>일자</th><th>항공사</th><th>편명</th><th>기종/Reg</th><th>구간</th><th>STD/ETD</th><th>특수화물(NOTOC)</th><th>인수인계 요약</th><th>관리</th></tr></thead>
          <tbody>
            ${savedFiles.map((f) => `
              <tr>
                <td>${f.flightDate || ""}</td>
                <td><span class="badge badge-code">${f.airlineCode}</span> ${f.airlineName || ""}</td>
                <td><strong>${f.flightNo}</strong></td>
                <td>${f.aircraft || "-"} / ${f.reg || "-"}</td>
                <td>${f.route || "-"}</td>
                <td>${f.std || "-"} ${f.etd ? `/ ${f.etd}` : ""}</td>
                <td>${f.specialLoad || "-"}</td>
                <td style="max-width:240px;">${f.remarks || "-"}</td>
                <td>
                  <button type="button" class="btn btn-sky btn-sm sf-open-saved" data-id="${f.id}">열기</button>
                  ${admin ? `<button type="button" class="btn btn-danger btn-sm sf-del-saved" data-id="${f.id}">삭제</button>` : ""}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>`}
    </div>

    <!-- 스케줄 테이블 (STATION FILE.xlsx 1:1 컬럼) -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
        <h4 style="margin:0; border:none; padding:0;">✈ 운항 스케줄 리스트 (클릭 시 편명 · 날짜 · 시간 자동 입력)</h4>
        <span id="sf-updated-at" style="font-size:12px; color:var(--text-muted);"></span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>일자</th><th>코드</th><th>항공사명</th><th>편명</th><th>여객/화물</th>
              <th>등록기호</th><th>기종</th><th>구간</th><th>STD/A</th><th>ETD/A</th><th>주기장</th><th>현황</th><th>작업</th>
            </tr>
          </thead>
          <tbody id="sf-schedule-tbody"></tbody>
        </table>
      </div>
    </div>
  `;

  const renderTable = () => {
    const day = document.getElementById("sf-day").value;
    const ftype = document.getElementById("sf-type").value;
    const outboundOnly = document.getElementById("sf-outbound-only").checked;
    const noCs = document.getElementById("sf-no-cs").checked;
    const foreignOnly = document.getElementById("sf-foreign-only").checked;
    const kw = document.getElementById("sf-search").value.trim().toLowerCase();

    const filtered = cachedScheduleRows.filter((r) => {
      if (day !== "ALL" && !(r["일자"] || "").includes(day)) return false;
      if (ftype !== "ALL" && r["여객/화물"] !== ftype) return false;
      if (outboundOnly && !["OUTBOUND", "DEP", "출발", ""].includes((r["구분"] || "").toUpperCase())) return false;
      if (noCs && r._is_cs) return false;
      if (foreignOnly && ["KE", "OZ"].includes((r["항공사코드"] || "").toUpperCase())) return false;
      if (kw && !`${r["항공사코드"]} ${r["항공사명"]} ${r["편명"]} ${r["기종"]} ${r["도착지"]}`.toLowerCase().includes(kw)) return false;
      return true;
    });

    document.getElementById("sf-count").textContent = `${filtered.length}편 표시 중 (전체 ${cachedScheduleRows.length}편)`;
    document.getElementById("sf-updated-at").textContent = cachedUpdatedAt ? `DB 갱신: ${cachedUpdatedAt}` : "";
    const tbody = document.getElementById("sf-schedule-tbody");
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="13" style="text-align:center; padding:24px; color:var(--text-muted);">상단 [airpulse-db 스케줄 가져오기] 또는 [CSV 파일 열기]로 스케줄을 불러오세요.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.slice(0, 200).map((r, idx) => {
      const sfKey = makeSfKey(r["일자코드"] || r["일자"], r["편명"]);
      const hasSaved = savedMap.has(sfKey);
      return `
        <tr>
          <td>${r["일자"]}</td>
          <td><span class="badge badge-code">${r["항공사코드"]}</span></td>
          <td>${r["항공사명"]}</td>
          <td><strong>${r["편명"]}</strong></td>
          <td><span class="badge ${r["여객/화물"] === "화물" ? "badge-cargo" : "badge-pax"}">${r["여객/화물"]}</span></td>
          <td>${r["등록기호"] || "-"}</td>
          <td>${r["기종"]}</td>
          <td>${r["출발지"]}→${r["도착지"]}</td>
          <td>${r["STD/A"]}</td>
          <td>${r["ETD/A"] || "-"}</td>
          <td>${r["주기장"] || "-"}</td>
          <td>${r["현황"] === "지연" ? `<span class="badge badge-delay">지연</span>` : (r["현황"] || "-")}</td>
          <td>
            <button type="button" class="btn ${hasSaved ? "btn-navy" : "btn-sky"} btn-sm sf-row-write" data-idx="${idx}">
              ${hasSaved ? "수정/열기" : "작성"}
            </button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".sf-row-write").forEach((btn) => {
      btn.onclick = () => openStationEditor(filtered[Number(btn.dataset.idx)], null, emailReqs);
    });
  };

  renderTable();

  ["sf-day", "sf-type", "sf-outbound-only", "sf-no-cs", "sf-foreign-only"].forEach((id) => {
    document.getElementById(id).onchange = renderTable;
  });
  document.getElementById("sf-search").oninput = renderTable;

  document.getElementById("sf-btn-fetch").onclick = async () => {
    const btn = document.getElementById("sf-btn-fetch");
    btn.disabled = true;
    btn.textContent = "불러오는 중...";
    const rows = await loadAirpulseSchedule(true);
    btn.disabled = false;
    btn.textContent = "🔄 airpulse-db 스케줄 가져오기";
    if (rows.length === 0) {
      alert("airpulse-db에서 데이터를 가져오지 못했습니다. 버킷 CORS 설정 또는 CSV 파일/붙여넣기를 확인해 주세요.");
    }
    renderTable();
  };

  document.getElementById("sf-csv-file").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    cachedScheduleRows = parseScheduleData(text);
    renderTable();
  };

  document.getElementById("sf-btn-paste").onclick = () => {
    openModal("STATION FILE CSV 붙여넣기", `
      <p style="font-size:12.5px; color:var(--text-muted); margin-top:0;">STATION FILE.xlsx의 CSV 텍스트를 그대로 붙여넣으세요.</p>
      <textarea id="sf-paste-area" style="width:100%; min-height:220px; font-family:monospace; font-size:12px;"></textarea>
      <button type="button" class="btn btn-sky" id="sf-paste-apply" style="margin-top:10px;">적용하기</button>
    `);
    document.getElementById("sf-paste-apply").onclick = () => {
      cachedScheduleRows = parseScheduleData(document.getElementById("sf-paste-area").value);
      closeModal();
      renderTable();
    };
  };

  document.getElementById("sf-btn-manual-new")?.addEventListener("click", () => openStationEditor(null, null, emailReqs));

  container.querySelectorAll(".sf-open-saved").forEach((b) => {
    b.onclick = () => openStationEditor(null, savedMap.get(b.dataset.id), emailReqs);
  });
  container.querySelectorAll(".sf-del-saved").forEach((b) => {
    b.onclick = async () => {
      if (confirm("저장된 Station File을 삭제할까요?")) {
        await deleteDocument("station_files", b.dataset.id);
        refreshCurrentRoute();
      }
    };
  });

  if (params.flight) {
    const key = makeSfKey(params.flight["일자코드"] || params.flight["일자"], params.flight["편명"]);
    openStationEditor(params.flight, savedMap.get(key), emailReqs);
  }
}

function makeSfKey(dateStr, flightNo) {
  return `${(dateStr || "dt").replace(/[^a-zA-Z0-9가-힣]/g, "")}_${(flightNo || "").trim().toUpperCase()}`;
}

function openStationEditor(flightRow, existingSaved, emailReqs) {
  const admin = isAdminUser();
  const data = existingSaved || {
    id: flightRow ? makeSfKey(flightRow["일자코드"] || flightRow["일자"], flightRow["편명"]) : "",
    flightDate: flightRow?.["일자"] || new Date().toISOString().slice(0, 10),
    airlineCode: flightRow?.["항공사코드"] || "",
    airlineName: flightRow?.["항공사명"] || "",
    flightNo: flightRow?.["편명"] || "",
    aircraft: flightRow?.["기종"] || "",
    reg: flightRow?.["등록기호"] || "",
    route: flightRow ? `${flightRow["출발지"]}-${flightRow["도착지"]}` : "ICN-",
    std: flightRow?.["STD/A"] || "",
    etd: flightRow?.["ETD/A"] || "",
    stand: flightRow?.["주기장"] || "",
    uldSummary: "",
    specialLoad: "",
    remarks: ""
  };

  // 해당 항공사에 현재 유효한(진행중/기간한정) 메일 요청 자동 조회!
  const code = (data.airlineCode || "").toUpperCase();
  const activeAlerts = emailReqs.filter((r) => r.status !== "종료" && r.airlineCode.toUpperCase() === code);

  openModal(`Station File · ${data.flightNo || "신규 작성"}`, `
    ${activeAlerts.length > 0 ? `
      <div class="alert-banner">
        <strong>⚠ [${code}] 현재 유효한 항공사 메일 요청 (${activeAlerts.length}건)</strong>
        ${activeAlerts.map((a) => `<div style="margin-top:6px;">• <strong>${a.title}</strong> (${a.period})<br/><span style="font-size:12.5px;">${a.content}</span></div>`).join("")}
      </div>
    ` : ""}

    <form id="sf-edit-form">
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px;">
        <div class="form-group"><label>일자</label><input type="text" id="sf-f-date" value="${data.flightDate}" required /></div>
        <div class="form-group"><label>항공사 코드</label><input type="text" id="sf-f-code" value="${data.airlineCode}" required style="text-transform:uppercase;" /></div>
        <div class="form-group"><label>편명</label><input type="text" id="sf-f-flt" value="${data.flightNo}" required style="text-transform:uppercase;" /></div>
        <div class="form-group"><label>항공사명</label><input type="text" id="sf-f-name" value="${data.airlineName}" /></div>
        <div class="form-group"><label>기종 / Reg</label><input type="text" id="sf-f-ac" value="${data.aircraft}" placeholder="74N / 77L" /></div>
        <div class="form-group"><label>등록기호</label><input type="text" id="sf-f-reg" value="${data.reg}" /></div>
        <div class="form-group"><label>구간</label><input type="text" id="sf-f-route" value="${data.route}" /></div>
        <div class="form-group"><label>STD / ETD</label><input type="text" id="sf-f-std" value="${data.std}${data.etd ? " / " + data.etd : ""}" /></div>
        <div class="form-group"><label>주기장</label><input type="text" id="sf-f-stand" value="${data.stand}" /></div>
      </div>

      <div class="form-group">
        <label>ULD / Build-up 현황 (PMC, AKE, 비닐/쇼링 등)</label>
        <textarea id="sf-f-uld" style="min-height:70px;">${data.uldSummary || ""}</textarea>
      </div>
      <div class="form-group">
        <label>Special Load / NOTOC (ELI, MAG, RMD, DG, AVI, PER 등)</label>
        <input type="text" id="sf-f-spl" value="${data.specialLoad || ""}" placeholder="예: ELI 2PLT (1L/2L), MAG 1PC" />
      </div>
      <div class="form-group">
        <label>Loadmaster 특이사항 & 인수인계 (Remarks)</label>
        <textarea id="sf-f-rem" style="min-height:90px;">${data.remarks || ""}</textarea>
      </div>
      ${admin ? `<button type="submit" class="btn btn-sky">Station File 저장</button>` : `<p style="color:var(--text-muted); font-size:12.5px;">* 열람자 계정은 읽기 전용입니다.</p>`}
    </form>
  `);

  document.getElementById("sf-edit-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!admin) return;
    const flt = document.getElementById("sf-f-flt").value.trim().toUpperCase();
    const dt = document.getElementById("sf-f-date").value.trim();
    const docId = data.id || makeSfKey(dt, flt);
    await saveDocument("station_files", docId, {
      flightDate: dt,
      airlineCode: document.getElementById("sf-f-code").value.trim().toUpperCase(),
      airlineName: document.getElementById("sf-f-name").value.trim(),
      flightNo: flt,
      aircraft: document.getElementById("sf-f-ac").value.trim(),
      reg: document.getElementById("sf-f-reg").value.trim(),
      route: document.getElementById("sf-f-route").value.trim(),
      std: document.getElementById("sf-f-std").value.trim(),
      etd: "",
      stand: document.getElementById("sf-f-stand").value.trim(),
      uldSummary: document.getElementById("sf-f-uld").value.trim(),
      specialLoad: document.getElementById("sf-f-spl").value.trim(),
      remarks: document.getElementById("sf-f-rem").value.trim(),
      updatedAt: new Date().toISOString().slice(0, 16).replace("T", " ")
    });
    closeModal();
    refreshCurrentRoute();
  });
}