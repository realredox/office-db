import { fetchCollection, saveDocument, deleteDocument, isAdminUser } from "../firebase-service.js";
import { DEFAULT_AIRCRAFT_SPECS, DEFAULT_ULD_SPECS, DEFAULT_LOADABILITY_AIRCRAFT } from "../data-defaults.js";
import { openModal, closeModal, refreshCurrentRoute } from "../router.js";

export async function render(container, params = {}) {
  const sub = params.sub || "specs"; // specs | uld | loadability
  const specsFilter = params.specsFilter || "화물기";
  const uldFilter = params.uldFilter || "컨테이너";

  const [aircraftSpecs, uldSpecs] = await Promise.all([
    fetchCollection("aircraft_specs", DEFAULT_AIRCRAFT_SPECS),
    fetchCollection("uld_specs", DEFAULT_ULD_SPECS)
  ]);
  const admin = isAdminUser();

  container.innerHTML = `
    <div class="breadcrumb">홈 / 기종별 메뉴얼</div>
    <div class="page-header">
      <h2>기종별 메뉴얼 (항공기 특성 · ULD · 탑재 가능성 확인)</h2>
      <div style="display:flex; gap:8px;">
        ${admin && sub === "specs" ? `<button type="button" class="btn btn-sky" id="btn-add-ac">+ 기종 추가</button>` : ""}
        ${admin && sub === "uld" ? `<button type="button" class="btn btn-sky" id="btn-add-uld">+ ULD 추가</button>` : ""}
      </div>
    </div>

    <div class="sub-tabs">
      <button type="button" class="sub-tab ${sub === "specs" ? "active" : ""}" data-asub="specs">항공기 특성</button>
      <button type="button" class="sub-tab ${sub === "uld" ? "active" : ""}" data-asub="uld">단위 탑재 용기 (ULD)</button>
      <button type="button" class="sub-tab ${sub === "loadability" ? "active" : ""}" data-asub="loadability">탑재 가능성 확인</button>
    </div>

    <div id="aircraft-sub-body"></div>
  `;

  container.querySelectorAll("[data-asub]").forEach((b) => {
    b.onclick = () => render(container, { ...params, sub: b.dataset.asub });
  });

  const body = document.getElementById("aircraft-sub-body");

  if (sub === "specs") {
    const types = ["화물기", "여객기", "기종별 온도 및 환기"];
    const rows = aircraftSpecs.filter((a) => a.type === specsFilter);
    body.innerHTML = `
      <div class="sub-tabs" style="margin-bottom:14px;">
        ${types.map((t) => `<button type="button" class="sub-tab ${specsFilter === t ? "active" : ""}" data-stype="${t}">${t}</button>`).join("")}
      </div>
      ${rows.map((a, idx) => `
        <div class="accordion-item">
          <button type="button" class="accordion-trigger" data-acc="${idx}">
            <span>${a.model}</span>
            <span>▾</span>
          </button>
          <div class="accordion-body ${idx === 0 ? "" : "hidden"}" id="acc-body-${idx}">
            <p style="margin-top:0;"><strong>제원 / 도어 / 홀드:</strong> ${a.specs}</p>
            <p style="margin-bottom:8px; white-space:pre-line;"><strong>조업 유의사항:</strong> ${a.notes || "-"}</p>
            ${admin ? `
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn btn-outline btn-sm btn-edit-ac" data-id="${a.id}">수정</button>
                <button type="button" class="btn btn-danger btn-sm btn-del-ac" data-id="${a.id}">삭제</button>
              </div>` : ""}
          </div>
        </div>
      `).join("")}
    `;

    body.querySelectorAll("[data-stype]").forEach((b) => {
      b.onclick = () => render(container, { ...params, sub: "specs", specsFilter: b.dataset.stype });
    });
    body.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.onclick = () => document.getElementById(`acc-body-${btn.dataset.acc}`).classList.toggle("hidden");
    });
    document.getElementById("btn-add-ac")?.addEventListener("click", () => openAcForm(null, specsFilter));
    body.querySelectorAll(".btn-edit-ac").forEach((b) => {
      b.onclick = () => openAcForm(aircraftSpecs.find((x) => x.id === b.dataset.id));
    });
    body.querySelectorAll(".btn-del-ac").forEach((b) => {
      b.onclick = async () => {
        if (confirm("삭제할까요?")) {
          await deleteDocument("aircraft_specs", b.dataset.id);
          refreshCurrentRoute();
        }
      };
    });
  } else if (sub === "uld") {
    const cats = ["컨테이너", "팔레트", "온도조절 컨테이너"];
    const rows = uldSpecs.filter((u) => u.category === uldFilter);
    body.innerHTML = `
      <div class="sub-tabs" style="margin-bottom:14px;">
        ${cats.map((c) => `<button type="button" class="sub-tab ${uldFilter === c ? "active" : ""}" data-ucat="${c}">${c}</button>`).join("")}
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>ULD Type (IATA Code)</th><th>Max Capacity (Tare Weight)</th><th>Dimension (Inch / cm)</th><th>Utility</th><th>Aircraft Type</th>${admin ? "<th>관리</th>" : ""}</tr>
          </thead>
          <tbody>
            ${rows.map((u) => `
              <tr>
                <td><strong>${u.code}</strong></td>
                <td>${u.maxCapacity}</td>
                <td>${u.dimInch}<br/><span style="font-size:12px; color:var(--text-muted);">(${u.dimCm || "-"} cm)</span></td>
                <td>${u.utility}</td>
                <td>${u.aircraft}</td>
                ${admin ? `
                  <td>
                    <button type="button" class="btn btn-outline btn-sm btn-edit-uld" data-id="${u.id}">수정</button>
                    <button type="button" class="btn btn-danger btn-sm btn-del-uld" data-id="${u.id}">삭제</button>
                  </td>` : ""}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    body.querySelectorAll("[data-ucat]").forEach((b) => {
      b.onclick = () => render(container, { ...params, sub: "uld", uldFilter: b.dataset.ucat });
    });
    document.getElementById("btn-add-uld")?.addEventListener("click", () => openUldForm(null, uldFilter));
    body.querySelectorAll(".btn-edit-uld").forEach((b) => {
      b.onclick = () => openUldForm(uldSpecs.find((x) => x.id === b.dataset.id));
    });
    body.querySelectorAll(".btn-del-uld").forEach((b) => {
      b.onclick = async () => {
        if (confirm("삭제할까요?")) {
          await deleteDocument("uld_specs", b.dataset.id);
          refreshCurrentRoute();
        }
      };
    });
  } else {
    // 탑재 가능성 확인 (Loadability Check)
    body.innerHTML = `
      <div class="card">
        <h4>탑재 가능성 확인 (Loadability Check)</h4>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:12px; align-items:end;">
          <div class="form-group" style="margin:0;"><label>길이 *</label><input type="number" id="ld-l" placeholder="예: 250" step="0.1" /></div>
          <div class="form-group" style="margin:0;"><label>폭 *</label><input type="number" id="ld-w" placeholder="예: 180" step="0.1" /></div>
          <div class="form-group" style="margin:0;"><label>높이 *</label><input type="number" id="ld-h" placeholder="예: 155" step="0.1" /></div>
          <div class="form-group" style="margin:0;">
            <label>단위</label>
            <div style="display:flex; gap:12px; padding:8px 0;">
              <label><input type="radio" name="ld-unit" value="cm" checked /> cm</label>
              <label><input type="radio" name="ld-unit" value="in" /> in</label>
            </div>
          </div>
          <div class="form-group" style="margin:0; grid-column:span 2;">
            <label>기종 *</label>
            <select id="ld-ac">
              ${DEFAULT_LOADABILITY_AIRCRAFT.map((a, i) => `<option value="${i}">${a.name}</option>`).join("")}
            </select>
          </div>
        </div>
        <div style="margin-top:14px; text-align:right;">
          <button type="button" class="btn btn-sky" id="btn-ld-check" style="min-width:140px;">조회</button>
        </div>
        <div id="ld-result" style="margin-top:16px;"></div>
      </div>
    `;

    document.getElementById("btn-ld-check").onclick = () => {
      const factor = document.querySelector('input[name="ld-unit"]:checked').value === "in" ? 2.54 : 1;
      const l = parseFloat(document.getElementById("ld-l").value) * factor;
      const w = parseFloat(document.getElementById("ld-w").value) * factor;
      const h = parseFloat(document.getElementById("ld-h").value) * factor;
      if (!l || !w || !h) { alert("길이, 폭, 높이를 모두 입력하세요."); return; }

      const ac = DEFAULT_LOADABILITY_AIRCRAFT[Number(document.getElementById("ld-ac").value)];
      const [bigFloor, smallFloor] = [Math.max(l, w), Math.min(l, w)];
      const [acBig, acSmall] = [Math.max(ac.maxL, ac.maxW), Math.min(ac.maxL, ac.maxW)];

      const fitsHeight = h <= ac.maxH;
      const fitsFloor = bigFloor <= acBig && smallFloor <= acSmall;
      const ok = fitsHeight && fitsFloor;

      // 추천 ULD 판별 (cm 기준)
      const rec = [];
      if (h <= 160 && bigFloor <= 156 && smallFloor <= 153) rec.push("AKE (LD3)");
      if (h <= 160 && bigFloor <= 318 && smallFloor <= 153) rec.push("ALF (LD6)");
      if (h <= 160 && bigFloor <= 318 && smallFloor <= 224) rec.push("AAP (LD9) / PAG");
      if (h <= 295 && bigFloor <= 318 && smallFloor <= 244) rec.push("PMC (96x125 Pallet)");
      if (h <= 295 && bigFloor <= 606 && smallFloor <= 244) rec.push("PGA (20ft Pallet)");

      document.getElementById("ld-result").innerHTML = `
        <div class="alert-banner" style="background:${ok ? "#ECFDF5" : "#FEF2F2"}; border-color:${ok ? "#10B981" : "#EF4444"};">
          <strong style="font-size:15px;">${ok ? "✅ 탑재 가능 범위 내 화물입니다." : "❌ 기준 규격을 초과합니다 (도어 반입·회전 및 특수 작업 확인 필요)."}</strong>
          <div style="margin-top:6px; font-size:13px;">
            • 환산 규격(cm): <strong>${l.toFixed(1)} x ${w.toFixed(1)} x ${h.toFixed(1)} cm</strong><br/>
            • 선택 기종 최대 허용 참고: <strong>${ac.maxL} x ${ac.maxW} x ${ac.maxH} cm</strong> (${ac.note})<br/>
            • 추천 ULD: <strong>${rec.length ? rec.join(", ") : "표준 ULD 초과 (20ft/Overhang/Nose 반입 검토)"}</strong>
          </div>
        </div>
      `;
    };
  }
}

function openAcForm(existing, defaultType = "화물기") {
  openModal(existing ? "기종 특성 수정" : "새 기종 추가", `
    <form id="ac-form">
      <div class="form-group"><label>구분</label>
        <select id="acf-type">
          <option value="화물기" ${(existing?.type || defaultType) === "화물기" ? "selected" : ""}>화물기</option>
          <option value="여객기" ${(existing?.type || defaultType) === "여객기" ? "selected" : ""}>여객기</option>
          <option value="기종별 온도 및 환기" ${(existing?.type || defaultType) === "기종별 온도 및 환기" ? "selected" : ""}>기종별 온도 및 환기</option>
        </select>
      </div>
      <div class="form-group"><label>기종명</label><input type="text" id="acf-model" value="${existing?.model || ""}" required /></div>
      <div class="form-group"><label>제원 / 도어 / 홀드</label><textarea id="acf-specs" required>${existing?.specs || ""}</textarea></div>
      <div class="form-group"><label>조업 유의사항</label><textarea id="acf-notes">${existing?.notes || ""}</textarea></div>
      <button type="submit" class="btn btn-sky">저장</button>
    </form>
  `);
  document.getElementById("ac-form").onsubmit = async (e) => {
    e.preventDefault();
    await saveDocument("aircraft_specs", existing?.id, {
      type: document.getElementById("acf-type").value,
      model: document.getElementById("acf-model").value.trim(),
      specs: document.getElementById("acf-specs").value.trim(),
      notes: document.getElementById("acf-notes").value.trim()
    });
    closeModal();
    refreshCurrentRoute();
  };
}

function openUldForm(existing, defaultCat = "컨테이너") {
  openModal(existing ? "ULD 정보 수정" : "새 ULD 추가", `
    <form id="uld-form">
      <div class="form-group"><label>분류</label>
        <select id="uf-cat">
          <option value="컨테이너" ${(existing?.category || defaultCat) === "컨테이너" ? "selected" : ""}>컨테이너</option>
          <option value="팔레트" ${(existing?.category || defaultCat) === "팔레트" ? "selected" : ""}>팔레트</option>
          <option value="온도조절 컨테이너" ${(existing?.category || defaultCat) === "온도조절 컨테이너" ? "selected" : ""}>온도조절 컨테이너</option>
        </select>
      </div>
      <div class="form-group"><label>ULD Type (IATA Code)</label><input type="text" id="uf-code" value="${existing?.code || ""}" required /></div>
      <div class="form-group"><label>Max Capacity (Tare Weight)</label><input type="text" id="uf-cap" value="${existing?.maxCapacity || ""}" required /></div>
      <div class="form-group"><label>Dimension (Inch)</label><input type="text" id="uf-in" value="${existing?.dimInch || ""}" required /></div>
      <div class="form-group"><label>Dimension (cm)</label><input type="text" id="uf-cm" value="${existing?.dimCm || ""}" /></div>
      <div class="form-group"><label>Utility</label><input type="text" id="uf-util" value="${existing?.utility || ""}" /></div>
      <div class="form-group"><label>Aircraft Type</label><input type="text" id="uf-ac" value="${existing?.aircraft || ""}" /></div>
      <button type="submit" class="btn btn-sky">저장</button>
    </form>
  `);
  document.getElementById("uld-form").onsubmit = async (e) => {
    e.preventDefault();
    await saveDocument("uld_specs", existing?.id, {
      category: document.getElementById("uf-cat").value,
      code: document.getElementById("uf-code").value.trim(),
      maxCapacity: document.getElementById("uf-cap").value.trim(),
      dimInch: document.getElementById("uf-in").value.trim(),
      dimCm: document.getElementById("uf-cm").value.trim(),
      utility: document.getElementById("uf-util").value.trim(),
      aircraft: document.getElementById("uf-ac").value.trim()
    });
    closeModal();
    refreshCurrentRoute();
  };
}