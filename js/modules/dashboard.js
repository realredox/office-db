import { APP_CONFIG } from "../config.js";
import { fetchCollection } from "../firebase-service.js";
import { DEFAULT_MANUALS, DEFAULT_EMAIL_REQUESTS } from "../data-defaults.js";
import { navigateTo } from "../router.js";
import { loadAirpulseSchedule } from "./station-file.js";

function matchDashScheduleKeyword(r, kw) {
  if (!kw) return true;
  const code = (r["항공사코드"] || "").toLowerCase().trim();
  const flt = (r["편명"] || "").replace(/\s+/g, "").toLowerCase();
  const fltSuffix = (code && flt.startsWith(code)) ? flt.slice(code.length) : flt;
  const dst = (r["도착지"] || "").toLowerCase().trim();
  const ac = (r["기종"] || "").toLowerCase().trim();

  if (code && (code === kw || (kw.length === 1 && code.startsWith(kw)))) return true;
  if (flt.startsWith(kw)) return true;
  if (/^\d+$/.test(kw) && fltSuffix.includes(kw)) return true;
  if (dst.includes(kw) || ac.includes(kw)) return true;
  return false;
}

export async function render(container) {
  const [manuals, requests] = await Promise.all([
    fetchCollection("manuals", DEFAULT_MANUALS),
    fetchCollection("airline_requests", DEFAULT_EMAIL_REQUESTS)
  ]);

  const activeReqs = requests.filter((r) => r.status !== "종료").slice(0, 3);
  const recentManuals = manuals.slice(0, 3);
  const airlineManuals = manuals.filter((m) => m.category === "airline").slice(0, 6);
  const guides = manuals.filter((m) => m.category === "special" || m.category === "manual").slice(0, 5);

  container.innerHTML = `
    <section class="hero-section">
      <div class="hero-content">
        <div>
          <h2>${APP_CONFIG.companyName} · Loadmaster Operations Hub</h2>
          <p>외항기 수출 조업 매뉴얼 · 기종/ULD 탑재 판정 · Station File · 현장 계산기 통합 포털</p>
        </div>
        <div class="hero-quick-badges">
          <button type="button" class="hero-pill" id="quick-ai-btn">🤖 AI PDF 매뉴얼 검색</button>
          <button type="button" class="hero-pill" id="quick-vinyl-btn">📦 비닐 계산기</button>
          <button type="button" class="hero-pill" id="quick-calc-btn">🧮 업무 계산기</button>
        </div>
      </div>

      <div class="dark-search-bar">
        <div class="search-box-panel">
          <div class="search-box-title">
            <span>항공사 매뉴얼 / 키워드 빠른 검색</span>
            <span style="color:#94A3B8; font-weight:400;">예: CV, K4 / ELI, MAG, RMD</span>
          </div>
          <div class="search-row">
            <input type="text" id="hero-airline-code" class="code-input" placeholder="2코드" maxlength="3" />
            <input type="text" id="hero-keyword" class="kw-input" placeholder="키워드 입력 (ELI, MAG, RMD 등)" />
            <button type="button" class="btn btn-sky" id="hero-btn-search">검색</button>
          </div>
        </div>

        <div class="search-box-panel">
          <div class="search-box-title">
            <span>airpulse-db 스케줄 조회 → Station File 작성</span>
            <div class="radio-inline">
              <label><input type="radio" name="hero-day" value="오늘" checked /> 오늘</label>
              <label><input type="radio" name="hero-day" value="내일" /> 내일</label>
            </div>
          </div>
          <div class="search-row">
            <input type="text" id="hero-flt-filter" class="code-input" style="width:110px" placeholder="코드/편명" />
            <select id="hero-type-filter">
              <option value="ALL">전체 (화물+여객)</option>
              <option value="화물">화물기</option>
              <option value="여객">여객기</option>
            </select>
            <button type="button" class="btn btn-sky" id="hero-btn-schedule">조회</button>
          </div>
        </div>
      </div>
    </section>

    <section id="hero-schedule-result" class="card hidden" style="margin-bottom:20px;"></section>

    <section class="grid-2">
      <div class="portal-card">
        <div class="portal-card-head">
          <h3>항공사 메일 요청 · 최근 업데이트</h3>
          <button type="button" class="btn-link" id="go-reqs">전체보기</button>
        </div>
        <ul class="list-clean">
          ${activeReqs.map((r) => `
            <li class="dash-req-item" data-code="${r.airlineCode}">
              <span class="item-title"><span class="badge ${r.status === "진행중" ? "badge-active" : "badge-temp"}">${r.airlineCode}</span> ${r.title}</span>
              <span class="item-date">${r.updatedAt || ""}</span>
            </li>
          `).join("")}
          ${recentManuals.map((m) => `
            <li class="dash-manual-item" data-id="${m.id}" data-cat="${m.category}">
              <span class="item-title">${m.title}</span>
              <span class="item-date">${m.updatedAt || ""}</span>
            </li>
          `).join("")}
        </ul>
      </div>

      <div class="portal-card">
        <div class="portal-card-head">
          <h3>외항사 핸들링 규정</h3>
          <button type="button" class="btn-link" id="go-airlines">전체보기</button>
        </div>
        <ul class="list-clean">
          ${airlineManuals.map((m) => `
            <li class="dash-manual-item" data-id="${m.id}" data-cat="airline">
              <span class="item-title"><span class="badge badge-code">${m.airlineCode}</span> ${m.title}</span>
              <span class="item-date">${m.updatedAt || ""}</span>
            </li>
          `).join("")}
        </ul>
      </div>

      <div class="portal-card">
        <div class="portal-card-head">
          <h3>Loadmaster 핵심 가이드</h3>
          <button type="button" class="btn-link" id="go-special">전체보기</button>
        </div>
        <ul class="list-clean">
          ${guides.map((m) => `
            <li class="dash-manual-item" data-id="${m.id}" data-cat="${m.category}">
              <span class="item-title">${m.title}</span>
              <span class="item-date">${m.updatedAt || ""}</span>
            </li>
          `).join("")}
          <li id="dash-go-loadability">
            <span class="item-title">📐 기종별 특성 · ULD · Loadability 확인</span>
            <span class="item-date">바로가기 →</span>
          </li>
        </ul>
      </div>

      <div class="portal-card">
        <div class="portal-card-head">
          <h3>특수화물 · 현장 도구 바로가기</h3>
          <button type="button" class="btn-link" id="go-tools">도구 모음</button>
        </div>
        <ul class="list-clean">
          <li id="dash-go-eli">
            <span class="item-title"><span class="badge badge-temp">특수</span> 리튬 배터리 (ELI / ELM / RLI / RLM) 빠른 조회</span>
            <span class="item-date">조회 →</span>
          </li>
          <li id="dash-go-mag">
            <span class="item-title"><span class="badge badge-temp">특수</span> 자성물질(MAG) · 방사성(RMD) 특수화물 규정</span>
            <span class="item-date">조회 →</span>
          </li>
          <li id="dash-go-sf">
            <span class="item-title"><span class="badge badge-code">SF</span> Station File 작성 · 스케줄 조회</span>
            <span class="item-date">열기 →</span>
          </li>
          <li id="dash-go-vinyl">
            <span class="item-title"><span class="badge badge-cargo">도구</span> 비닐 계산기 (Cover / Base 규격·수량)</span>
            <span class="item-date">열기 →</span>
          </li>
          <li id="dash-go-calc">
            <span class="item-title"><span class="badge badge-cargo">도구</span> 업무 계산기 (단위 · Zulu · Multi CBM · MU5050)</span>
            <span class="item-date">열기 →</span>
          </li>
          <li id="dash-go-ai">
            <span class="item-title"><span class="badge badge-active">AI</span> Google Drive PDF 매뉴얼 검색</span>
            <span class="item-date">검색 →</span>
          </li>
        </ul>
      </div>
    </section>
  `;

  document.getElementById("quick-ai-btn").onclick = () => navigateTo("tools", { sub: "ai" });
  document.getElementById("quick-vinyl-btn").onclick = () => navigateTo("tools", { sub: "vinyl" });
  document.getElementById("quick-calc-btn").onclick = () => navigateTo("tools", { sub: "calc" });

  const runSearch = () => {
    const code = document.getElementById("hero-airline-code").value.trim().toUpperCase();
    const kw = document.getElementById("hero-keyword").value.trim();
    navigateTo("manuals", { tab: code ? "airline" : "all", code, keyword: kw });
  };
  document.getElementById("hero-btn-search").onclick = runSearch;
  document.getElementById("hero-keyword").addEventListener("keydown", (e) => { if (e.key === "Enter") runSearch(); });
  document.getElementById("hero-airline-code").addEventListener("keydown", (e) => { if (e.key === "Enter") runSearch(); });

  const runSchedule = async () => {
    const day = document.querySelector('input[name="hero-day"]:checked').value;
    const kw = document.getElementById("hero-flt-filter").value.trim().toLowerCase().replace(/\s+/g, "");
    const typeFilter = document.getElementById("hero-type-filter").value;
    const box = document.getElementById("hero-schedule-result");
    box.classList.remove("hidden");
    box.innerHTML = `<p>airpulse-db에서 <strong>${day}</strong> 스케줄을 불러오는 중...</p>`;

    const rows = await loadAirpulseSchedule();
    const filtered = rows.filter((r) => {
      const isOutbound = ["OUTBOUND", "DEP", "출발", ""].includes((r.구분 || "").toUpperCase());
      const isMainOp = !r._is_cs;
      const isForeign = (r["항공사코드"] || "").toUpperCase() !== "KE";
      const matchDay = !r.일자 || r.일자.includes(day);
      const matchCode = matchDashScheduleKeyword(r, kw);
      const matchType = typeFilter === "ALL" || r["여객/화물"] === typeFilter;
      return isOutbound && isMainOp && isForeign && matchDay && matchCode && matchType;
    }).slice(0, 40);

    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
        <strong>✈ ${day} 스케줄 조회 결과 (${filtered.length}건 표시)</strong>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-navy btn-sm" id="btn-open-sf-full">Station File 전체 화면 열기</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-close-sched">닫기</button>
        </div>
      </div>
      ${filtered.length === 0 ? `<p style="color:var(--text-muted)">불러온 데이터가 없거나 조건에 맞는 편명이 없습니다. Station File 화면에서 CSV 파일을 직접 불러오거나 <code>config.js</code>의 <code>airpulseScheduleUrl</code>을 확인하세요.</p>` : `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>일자</th><th>항공사</th><th>편명</th><th>여객/화물</th><th>기종</th><th>목적지</th><th>STD</th><th>ETD</th><th>주기장</th><th>작업</th></tr></thead>
          <tbody>
            ${filtered.map((r, i) => `
              <tr>
                <td>${r.일자}</td>
                <td><span class="badge badge-code">${r.항공사코드}</span> ${r.항공사명}</td>
                <td><strong>${r.편명}</strong></td>
                <td><span class="badge ${r["여객/화물"] === "화물" ? "badge-cargo" : "badge-pax"}">${r["여객/화물"]}</span></td>
                <td>${r.기종}</td>
                <td>${r.출발지}→${r.도착지}</td>
                <td>${r["STD/A"]}</td>
                <td>${r["ETD/A"] || "-"}</td>
                <td>${r.주기장 || "-"}</td>
                <td><button type="button" class="btn btn-sky btn-sm btn-write-sf" data-idx="${i}">Station File 작성</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>`}
    `;

    document.getElementById("btn-close-sched")?.addEventListener("click", () => box.classList.add("hidden"));
    document.getElementById("btn-open-sf-full")?.addEventListener("click", () => navigateTo("station-file", {}));
    box.querySelectorAll(".btn-write-sf").forEach((b) => {
      b.addEventListener("click", () => navigateTo("station-file", { flight: filtered[Number(b.dataset.idx)] }));
    });
  };

  document.getElementById("hero-btn-schedule").onclick = runSchedule;
  document.getElementById("hero-flt-filter").addEventListener("keydown", (e) => { if (e.key === "Enter") runSchedule(); });

  document.getElementById("go-reqs").onclick = () => navigateTo("manuals", { tab: "requests" });
  document.getElementById("go-airlines").onclick = () => navigateTo("manuals", { tab: "airline" });
  document.getElementById("go-special").onclick = () => navigateTo("manuals", { tab: "special" });
  document.getElementById("go-tools").onclick = () => navigateTo("tools", { sub: "vinyl" });
  document.getElementById("dash-go-loadability").onclick = () => navigateTo("aircraft", { sub: "loadability" });

  document.getElementById("dash-go-eli").onclick = () => navigateTo("manuals", { tab: "all", keyword: "ELI" });
  document.getElementById("dash-go-mag").onclick = () => navigateTo("manuals", { tab: "special" });
  document.getElementById("dash-go-sf").onclick = () => navigateTo("station-file", {});
  document.getElementById("dash-go-vinyl").onclick = () => navigateTo("tools", { sub: "vinyl" });
  document.getElementById("dash-go-calc").onclick = () => navigateTo("tools", { sub: "calc" });
  document.getElementById("dash-go-ai").onclick = () => navigateTo("tools", { sub: "ai" });

  container.querySelectorAll(".dash-req-item").forEach((el) => {
    el.onclick = () => navigateTo("manuals", { tab: "requests", code: el.dataset.code });
  });
  container.querySelectorAll(".dash-manual-item").forEach((el) => {
    el.onclick = () => navigateTo("manuals", { tab: el.dataset.cat, openId: el.dataset.id });
  });
}