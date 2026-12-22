import { APP_CONFIG } from "../config.js";
import { fetchCollection, saveDocument, deleteDocument, isAdminUser } from "../firebase-service.js";
import { DEFAULT_EMAIL_REQUESTS } from "../data-defaults.js";
import { openModal, closeModal, refreshCurrentRoute } from "../router.js";

let cachedScheduleRows = [];
let cachedUpdatedAt = "";

// =========================================================================
// 1. 항공사별 Special Notes / Check Point / 비닐 기준 / Tare 상수
// =========================================================================
const AIRLINE_SHEETS = {
  "7C": {
    notes: [
      "* E-FREIGHT (7C) : E-FREIGHT / ONLY ALL PAPERLESS 진행 (FHL만 전송 필수)",
      "* T/S MAIL : 7C3201 (SPN) / 7C2103 (MNL) / 7C2503 (BKK) / 7C2315 (PQC) / 7C1107 (NRT) 등 확인",
      "* NO SHOW 발생 시 : T/S, LOCAL 구분하여 STN FILE 및 FFM 정확히 입력",
      "* ULD B/UP 및 BULK 적재 확인 후 최종 중량 CROSS CHECK",
      "", ""
    ],
    checks: [
      "* E-FREIGHT (7C) : EAW / EAP 확인 및 FHL 전송 여부",
      "* SPECIAL LOAD 확인 (NOTOC / DG / PER / AVI 등)",
      "* FIRST / LAST PRTL 발생 시 화물 분리 및 비고 기재",
      "* T/S MAIL 및 LOCAL MAIL 중량 정확히 구분 입력",
      "* MANIFEST 총 건수 · 중량 vs 적재 중량 CROSS CHECK",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", ""
    ]
  },
  "HX": {
    regA321: ["BLPR", "BLPQ", "BLPS", "BLPT", "BLPU", "BLPV", "BLPW", "BLPA", "BLPB", "BLPC", "BLPD", "BLPE", "BLPF", "BLPG", "BLPH", "BLPI", "BLPJ", "BLPK", "BLPL", "BLPM", "BLPN", "BLPO"],
    notes: [
      "* A321(ULD) / A320(BULK) 기종 및 REG NO 확인 필수",
      "* ULD 기종일 경우 AKH/PKC 규격 및 비닐(우기/일반) 사용 확인",
      "* DANGEROUS GOODS (ELI/ELM/DGR) 탑재 위치 및 NOTOC 확인",
      "* T/S 및 BUP 화물 유무 확인",
      "", ""
    ],
    checks: [
      "* A/C REG 확인 (ULD vs BULK 여부 확인)",
      "* ULD WTSLIP NET WT vs MANIFEST WT DIFF CHECK",
      "* BUILD-UP vs MANIFEST RECHECK (O/X)",
      "* SPECIAL LOAD / NOTOC 전달 확인",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", ""
    ]
  },
  "SC": {
    notes: [
      "* TAO / TNA 등 산동항공 노선별 탑재 제한 및 MAIL 확인",
      "* BULK 기종 : NET WT vs MANIFEST WT 차이 확인",
      "* DANGEROUS GOODS / LITHIUM BATTERY (ELI/ELM) 확인",
      "", "", ""
    ],
    checks: [
      "* MANIFEST AWB 건수 · 중량 CHECK",
      "* SPECIAL LOAD / NOTOC 확인",
      "* BULK 적재 및 TARE/NET WEIGHT CHECK",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", ""
    ]
  },
  "BX": {
    notes: [
      "* A321 (ULD) / A320 (BULK) 확인 및 T/S 유무 체크",
      "* SPECIAL LOAD (ELI/ELM/RMD/VAL 등) 탑재 위치 확인",
      "* WTSLIP vs MANIFEST 중량 대조 필수",
      "", "", ""
    ],
    checks: [
      "* ULD / BULK 적재 상태 및 비닐 사용 확인",
      "* BUILD-UP vs MANIFEST RECHECK",
      "* SPECIAL LOAD / NOTOC 확인",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", ""
    ]
  },
  "RS": {
    notes: [
      "* A321 (ULD/BULK 확인) · 노선별 MAIL / T/S 유무 확인",
      "* SPECIAL LOAD (DG / ELI / PER / AVI) 확인",
      "", "", "", ""
    ],
    checks: [
      "* MANIFEST 건수 및 중량 CROSS CHECK",
      "* WTSLIP vs MANIFEST WEIGHT CHECK",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", "", ""
    ]
  },
  "MU": {
    notes: [
      "* WEH (위해) / YNT (연태) / TAO (청도) / PVG (상해) 노선 구분",
      "* MU5050 검수 CBM / 수정 CBM 확인 (필요 시 업무 계산기 활용)",
      "* ULD 기종(PVG 등) : ULD MFST vs BUILDUP RECHECK(O/X) 필수",
      "* BULK 기종(YNT/WEH 등) : NET WT vs MANIFEST WT 차이 확인",
      "* SPECIAL LOAD (RFL/COL/ICE/RMD/ELI 등) NOTOC 및 온도 확인",
      ""
    ],
    checks: [
      "* DEADLOAD TOTAL PCS & DEADLOAD W/T & MFST W/T CHECK",
      "* ULD MFST vs BUILDUP 1:1 RECHECK (O/X)",
      "* WTSLIP TARE 적용 후 DIFF 오차 확인",
      "* SPECIAL LOAD / NOTOC 서명 및 전달",
      "* CBA CHECK",
      "* FINALIZE FLIGHT (출항일자 상호 CROSS CHECK)",
      "", "", "", ""
    ]
  },
  "HH": {
    notes: [
      "* BUP / PMC 등 팔레트 작업 시 NETTING & VINYL(일반/우기) 확인",
      "* TAS 노선 특수화물(DG/PER/VAL) 확인",
      "", "", "", ""
    ],
    checks: [
      "* PMC / BULK 적재 중량 및 BUP 확인",
      "* SPECIAL LOAD / NOTOC 확인",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", "", ""
    ]
  },
  "FM": {
    notes: [
      "* 상하이항공 (MU 계열 동일 기준 적용)",
      "* PVG 등 BULK/ULD 구분 및 DEADLOAD CHECK",
      "* SPECIAL LOAD / NOTOC 확인",
      "", "", ""
    ],
    checks: [
      "* DEADLOAD TOTAL PCS & W/T & MFST W/T CHECK",
      "* SPECIAL LOAD / NOTOC 확인",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", "", ""
    ]
  },
  "NX": {
    regUld: ["BMBT", "BMBB", "BMBR", "BMBO", "BMBM", "BMBL", "BMBH", "BMBJ", "BMBK", "BMBN", "BMBQ", "BMBS", "BMBI", "BMBG", "BMBP", "BMBF", "BMBW", "BMBX", "BMBY", "BMBZ", "BMBD", "BMBE", "BMBA", "BMBC"],
    notes: [
      "* A321(ULD: AKH/PKC) vs A320(BULK) 기종 REG NO 반드시 확인",
      "* BMB~ REG 해당 시 AKH.PKC 사용 및 비닐 규격 확인",
      "* MFM(마카오) 특수화물(VAL/ELI/PER) 탑재 확인",
      "", "", ""
    ],
    checks: [
      "* REG NO 확인 (AKH.PKC vs BULK)",
      "* WTSLIP vs MANIFEST WEIGHT CHECK",
      "* BUILD-UP vs MANIFEST RECHECK",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", ""
    ]
  },
  "BR": {
    notes: [
      "* TPE 노선 A330/B787/A321 ULD 및 BULK 구분 확인",
      "* RAP / RKN 온도조절 컨테이너 배터리·드라이아이스 체크",
      "* EAW/EAP 서류 및 NOTOC 확인",
      "", "", ""
    ],
    checks: [
      "* ULD MFST vs BUILDUP RECHECK (O/X)",
      "* WTSLIP NET WT vs MANIFEST WT DIFF CHECK",
      "* RAP / RKN / DG NOTOC 확인",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", ""
    ]
  },
  "9C": {
    notes: [
      "* 춘추항공 (PVG) BULK 적재 확인",
      "* SPECIAL LOAD 유무 및 DEADLOAD CHECK",
      "", "", "", ""
    ],
    checks: [
      "* MANIFEST AWB 건수 및 총 중량 CHECK",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", "", "", ""
    ]
  },
  "BI": {
    notes: [
      "* 로열브루나이 (BWN) BULK / ULD 확인",
      "* HALAL / PER / DG 특수화물 확인",
      "", "", "", ""
    ],
    checks: [
      "* MANIFEST 건수 및 중량 CHECK",
      "* SPECIAL LOAD / NOTOC 확인",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", "", ""
    ]
  },
  "3U": {
    notes: [
      "* 사천항공 (TFU/DYG) A321/A320 확인",
      "* T/S 및 특수화물(ELI/RMD 등) 탑재 확인",
      "", "", "", ""
    ],
    checks: [
      "* MANIFEST & WTSLIP WEIGHT CHECK",
      "* SPECIAL LOAD / NOTOC 확인",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", "", ""
    ]
  },
  "ZA": {
    notes: [
      "* 스카이 앙코르 항공 (KTI 등) BULK 적재 확인",
      "* CGO / MAIL / T/S 중량 구분 확인",
      "", "", "", ""
    ],
    checks: [
      "* MANIFEST 건수 및 중량 CHECK",
      "* CBA CHECK",
      "* FINALIZE FLIGHT",
      "", "", "", "", "", "", ""
    ]
  }
};

// ULD별 자동 Tare 중량 (kg)
const ULD_TARE_MAP = {
  RAP: 1100,
  RKN: 624,
  PMC: 120,
  P1P: 120,
  PAG: 110,
  PLA: 105,
  PKC: 45,
  AKE: 90,
  AKH: 90,
  DPE: 90,
  AKW: 110
};

// 비닐 계산 기준 (L, 2C, C, BULK -> 사이즈별 매수)
const STN_VINYL_RULES = {
  DEFAULT: {
    일반: { L: { "7*7.5": 1 }, "2C": { "6*6": 1 }, C: { "4*5": 1 }, BULK: { "4*4.5": 1 } },
    우기: { L: { "7*7.5": 2 }, "2C": { "6*6": 2 }, C: { "4*5": 1, "5*5": 1 }, BULK: { "4*4.5": 2 } }
  },
  NX: {
    일반: { L: { "7*7.5": 1 }, "2C": { "6*6": 1 }, C: { "4*5": 1 }, BULK: { "4*4.5": 1 } },
    우기: { L: { "7*7.5": 2 }, "2C": { "6*6": 2 }, C: { "4*5": 2 }, BULK: { "4*4.5": 2 } }
  },
  MU: {
    일반: { L: { "7*7.5": 1 }, "2C": { "6*6": 1 }, C: { "4*5": 1 }, BULK: { "3.5*3.5": 1 } },
    우기: { L: { "7*7.5": 2 }, "2C": { "6*6": 2 }, C: { "4*5": 2 }, BULK: { "4*4.5": 2 } }
  }
};

const SPECIAL_SCC_IGNORE = new Set(["EAW", "EAP", "ECC", "ECP", "XPS", "XPC", "GEN", "CON", "SPX", "SCO", "SHR", "VAL0"]);

// =========================================================================
// 2. 공용 유틸 & SheetJS 로더
// =========================================================================
function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function numVal(v) {
  if (typeof v === "number") return Number.isFinite(v) ? v : 0;
  const s = String(v ?? "").replace(/,/g, "").trim();
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
}

function fmtNum(n, digits = 0) {
  const v = Number(n) || 0;
  return v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function fmtTime(t) {
  const s = (t || "").trim();
  return /^\d{2}:\d{2}:\d{2}$/.test(s) ? s.slice(0, 5) : s;
}

function normAwb(awb) {
  return String(awb || "").replace(/[^0-9A-Za-z]/g, "").toUpperCase();
}

function normFlt(flt) {
  return String(flt || "").replace(/\s+/g, "").toUpperCase();
}

function fmtDate15DEC(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  const m1 = s.match(/(\d{1,2})[-\/\s]?([A-Za-z]{3})/);
  if (m1) return `${m1[1].padStart(2, "0")}${m1[2].toUpperCase()}`;
  const m2 = s.match(/(\d{1,2})\/(\d{1,2})/);
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  if (m2) return `${m2[2].padStart(2, "0")}${months[parseInt(m2[1], 10) - 1] || ""}`;
  return s;
}

function findNearbyVal(row, targetCol, minCol, maxCol, validator) {
  if (!row || targetCol < 0) return { col: -1, val: "" };
  const offsets = [0, -1, 1, -2, 2];
  for (const off of offsets) {
    const c = targetCol + off;
    if (c < minCol || c > maxCol || c >= row.length) continue;
    const v = String(row[c] ?? "").trim();
    if (!v) continue;
    if (!validator || validator(v)) return { col: c, val: v };
  }
  return { col: -1, val: "" };
}

function findLabelValue(grid, r, c) {
  const row = grid[r] || [];
  for (let cc = c + 1; cc <= Math.min(row.length - 1, c + 8); cc++) {
    const v = String(row[cc] || "").trim();
    if (v) return v;
  }
  const nextRow = grid[r + 1] || [];
  for (const cc of [c, c - 1, c + 1, c + 2]) {
    if (cc >= 0 && cc < nextRow.length) {
      const v = String(nextRow[cc] || "").trim();
      if (v) return v;
    }
  }
  return "";
}

async function ensureXLSX() {
  if (window.XLSX) return window.XLSX;
  await new Promise((resolve, reject) => {
    const sc = document.createElement("script");
    sc.src = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
    sc.onload = resolve;
    sc.onerror = () => reject(new Error("SheetJS 로드 실패"));
    document.head.appendChild(sc);
  });
  return window.XLSX;
}

async function readFileAsGrid(file) {
  const name = (file.name || "").toLowerCase();
  const buf = await file.arrayBuffer();

  if (name.endsWith(".csv") || name.endsWith(".txt") || name.endsWith(".tsv")) {
    const text = new TextDecoder("utf-8").decode(buf);
    return parsePlainTextGrid(text);
  }

  const XLSX = await ensureXLSX();
  const wb = XLSX.read(buf, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(ws, { header: 1, defval: "", raw: false });
}

function parsePlainTextGrid(text) {
  const lines = String(text || "").split(/\r?\n/).filter((l) => l.trim());
  return lines.map((l) => (l.includes("\t") ? l.split("\t") : l.split(",")).map((c) => c.trim()));
}

// =========================================================================
// 3. MANIFEST / ULD MFST / WTSLIP / BUILDUP 파서
// =========================================================================
function parseBulkManifestGrid(grid) {
  let flightNo = "";
  let flightDate = "";

  for (let r = 0; r < Math.min(grid.length, 8); r++) {
    const row = grid[r] || [];
    for (let c = 0; c < row.length; c++) {
      const val = String(row[c] || "").trim();
      if (!flightNo && /^FLIGHT\s*NO/i.test(val)) {
        const found = findLabelValue(grid, r, c);
        if (found) flightNo = normFlt(found);
      }
      if (!flightDate && /^DATE$/i.test(val)) {
        const found = findLabelValue(grid, r, c);
        if (found) flightDate = found;
      }
    }
  }

  let hdrIdx = -1;
  let colMap = {};
  for (let r = 0; r < Math.min(grid.length, 15); r++) {
    const row = (grid[r] || []).map((x) => String(x || "").trim().toUpperCase());
    const idxOrg = row.indexOf("ORG");
    const idxAwb = row.findIndex((x) => x === "AWB" || x === "AWB NUMBER" || x === "MAWB");
    const idxPcs = row.findIndex((x) => x === "PCS" || x === "PIECES");
    const idxWgt = row.findIndex((x) => x === "WGT" || x === "NET WT." || x === "WEIGHT");
    if (idxOrg !== -1 && idxAwb !== -1 && idxPcs !== -1 && idxWgt !== -1) {
      hdrIdx = r;
      const idxDesc = row.findIndex((x) => x.includes("DESCRIPTION"));
      colMap = {
        org: idxOrg,
        dst: row.indexOf("DST") !== -1 ? row.indexOf("DST") : row.indexOf("DES"),
        awb: idxAwb,
        pcs: idxPcs,
        wgt: idxWgt,
        desc: idxDesc,
        scc: row.indexOf("SCC") !== -1 ? row.indexOf("SCC") : row.indexOf("SHC")
      };
      break;
    }
  }

  const isNumStr = (v) => /^-?[\d,]+(\.\d+)?$/.test(v);
  const isAwbStr = (v) => /\d{3}-?\d{7,8}/.test(v);
  const isIata3 = (v) => /^[A-Z]{3}$/i.test(v);

  const items = [];
  if (hdrIdx !== -1) {
    for (let r = hdrIdx + 1; r < grid.length; r++) {
      const row = grid[r] || [];
      const rowJoined = row.join(" ");
      if (/\bTOTALS?\b/i.test(rowJoined) && !/SUB\s*TOTAL/i.test(rowJoined)) break;
      if (/SUB\s*TOTAL/i.test(rowJoined)) continue;

      let awbHit = findNearbyVal(row, colMap.awb, Math.max(0, colMap.awb - 2), colMap.pcs - 1, isAwbStr);
      if (!awbHit.val) {
        for (let c = 0; c < row.length; c++) {
          const v = String(row[c] ?? "").trim();
          if (isAwbStr(v)) {
            awbHit = { col: c, val: v };
            break;
          }
        }
      }
      if (!awbHit.val) continue;

      const orgHit = findNearbyVal(row, colMap.org, 0, awbHit.col - 1, isIata3);
      const dstHit = colMap.dst >= 0
        ? findNearbyVal(row, colMap.dst, Math.max(0, orgHit.col + 1), awbHit.col - 1, isIata3)
        : { col: -1, val: "" };

      const wgtMax = colMap.desc > colMap.wgt ? colMap.desc - 1 : colMap.wgt + 2;
      const wgtHit = findNearbyVal(row, colMap.wgt, colMap.pcs + 1, wgtMax, isNumStr);
      const pcsMax = wgtHit.col > 0 ? wgtHit.col - 1 : colMap.wgt - 1;
      const pcsHit = findNearbyVal(row, colMap.pcs, awbHit.col + 1, pcsMax, isNumStr);
      const sccHit = colMap.scc >= 0
        ? findNearbyVal(row, colMap.scc, colMap.wgt + 1, row.length - 1, null)
        : { col: -1, val: "" };

      items.push({
        org: orgHit.val.toUpperCase(),
        dst: dstHit.val.toUpperCase(),
        awb: awbHit.val,
        pcs: numVal(pcsHit.val),
        wgt: numVal(wgtHit.val),
        scc: sccHit.val.toUpperCase()
      });
    }
  }

  if (!flightNo) {
    for (let r = 0; r < Math.min(grid.length, 6); r++) {
      for (const cell of grid[r] || []) {
        const s = String(cell || "").trim();
        if (/^[A-Z0-9]{2}\s+\d{2,4}[A-Z]?$/i.test(s) && !/appendix/i.test(s)) {
          flightNo = normFlt(s);
          break;
        }
      }
      if (flightNo) break;
    }
  }

  return { flightNo, flightDate, items };
}

function parseUldManifestGrid(grid) {
  let flightNo = "";
  let flightDate = "";
  let dest = "";

  for (let r = 0; r < Math.min(grid.length, 12); r++) {
    const row = grid[r] || [];
    for (let c = 0; c < row.length; c++) {
      const val = String(row[c] || "").trim();
      if (!flightNo && /FLIGHT\s*NO/i.test(val)) {
        const found = findLabelValue(grid, r, c);
        if (found) flightNo = normFlt(found);
      }
      if (!flightDate && /^DATE$/i.test(val)) {
        const found = findLabelValue(grid, r, c);
        if (found) flightDate = found;
      }
      if (!dest && /AIRPORT OF UNLOADING/i.test(val)) {
        const found = findLabelValue(grid, r, c);
        if (found && /^[A-Z]{3}$/i.test(found)) dest = found.toUpperCase();
      }
      if (!flightNo && /^[A-Z0-9]{2}\s+\d{2,4}[A-Z]?$/i.test(val) && !/ANNEX/i.test(val)) {
        flightNo = normFlt(val);
      }
      if (!flightDate && /^\d{1,2}-[A-Za-z]{3}-\d{4}$/.test(val)) {
        flightDate = val;
      }
    }
  }

  let colMap = { awb: 0, pcs: 9, wgt: 16, org: 21, des: 24, scc: 35 };
  for (let r = 0; r < Math.min(grid.length, 25); r++) {
    const row = (grid[r] || []).map((x) => String(x || "").trim().toUpperCase());
    const idxAwb = row.findIndex((x) => x.includes("AWB"));
    const idxPcs = row.findIndex((x) => x === "PIECES" || x === "PCS");
    const idxWgt = row.findIndex((x) => x.startsWith("NET WT") || x === "WGT");
    const idxOrg = row.indexOf("ORG");
    const idxDes = row.indexOf("DES") !== -1 ? row.indexOf("DES") : row.indexOf("DST");
    const idxScc = row.indexOf("SCC") !== -1 ? row.indexOf("SCC") : row.indexOf("SHC");
    if (idxAwb !== -1 && idxPcs !== -1 && idxWgt !== -1) {
      colMap = { awb: idxAwb, pcs: idxPcs, wgt: idxWgt, org: idxOrg, des: idxDes, scc: idxScc };
      break;
    }
  }

  const isNumStr = (v) => /^-?[\d,]+(\.\d+)?$/.test(v);
  const isAwbStr = (v) => /\d{3}-?\d{7,8}/.test(v);
  const isIata3 = (v) => /^[A-Z]{3}$/i.test(v);

  const items = [];
  let currentUld = "BULK";

  for (let r = 0; r < grid.length; r++) {
    const row = grid[r] || [];
    const c0 = String(row[0] || "").trim();
    const c1 = String(row[1] || "").trim().toUpperCase();
    const rowUpper = row.join(" ").toUpperCase();

    if (/^TOTALS?$/i.test(c1) || /^TOTALS?$/i.test(c0) || rowUpper.includes("GRAND TOTAL")) break;
    if (/SUB\s*TOTAL/i.test(c0)) continue;

    if (/^\d+$/.test(c0) && (/^[A-Z]{3}[0-9A-Z]{4,9}$/.test(c1) || c1 === "BULK")) {
      currentUld = c1;
      continue;
    }

    const awbHit = findNearbyVal(row, colMap.awb, 0, Math.max(0, colMap.pcs - 1), isAwbStr);
    if (!awbHit.val) continue;

    const wgtHit = findNearbyVal(row, colMap.wgt, colMap.pcs + 1, row.length - 1, isNumStr);
    const pcsMax = wgtHit.col > 0 ? wgtHit.col - 1 : colMap.wgt - 1;
    const pcsHit = findNearbyVal(row, colMap.pcs, awbHit.col + 1, pcsMax, isNumStr);
    const orgHit = colMap.org >= 0
      ? findNearbyVal(row, colMap.org, Math.max(0, wgtHit.col + 1), row.length - 1, isIata3)
      : { col: -1, val: "ICN" };
    const desHit = colMap.des >= 0
      ? findNearbyVal(row, colMap.des, Math.max(0, orgHit.col + 1), row.length - 1, isIata3)
      : { col: -1, val: dest };
    const sccHit = colMap.scc >= 0
      ? findNearbyVal(row, colMap.scc, Math.max(0, desHit.col + 1), row.length - 1, null)
      : { col: -1, val: "" };

    items.push({
      uld: currentUld,
      awb: awbHit.val,
      pcs: numVal(pcsHit.val),
      wgt: numVal(wgtHit.val),
      org: (orgHit.val || "ICN").toUpperCase(),
      dst: (desHit.val || dest).toUpperCase(),
      scc: sccHit.val.toUpperCase()
    });
  }

  return { flightNo, flightDate, dest, items };
}

function parseWtslipGrid(grid) {
  let hdrIdx = -1;
  let colMap = {};
  for (let r = 0; r < Math.min(grid.length, 15); r++) {
    const row = (grid[r] || []).map((x) => String(x || "").trim().toUpperCase());
    const idxUld = row.findIndex((x) => x.includes("ULD NO") || x === "ULD");
    const idxGross = row.findIndex((x) => x.includes("GROSS"));
    if (idxUld !== -1 && idxGross !== -1) {
      hdrIdx = r;
      colMap = {
        flt: row.findIndex((x) => x.includes("FLT")),
        dat: row.findIndex((x) => x === "DAT" || x === "DATE"),
        cont: row.findIndex((x) => x === "CONT"),
        uld: idxUld,
        udst: row.findIndex((x) => x.includes("UDST") || x === "DEST" || x === "DST"),
        gross: idxGross,
        net: row.findIndex((x) => x.includes("NET")),
        uldType: row.findIndex((x) => x.includes("ULD TYPE") || x === "TYPE"),
        urmk: row.findIndex((x) => x.includes("URMK") || x.includes("RMK"))
      };
      break;
    }
  }

  const rows = [];
  const start = hdrIdx !== -1 ? hdrIdx + 1 : 0;
  for (let r = start; r < grid.length; r++) {
    const row = grid[r] || [];
    const uldNo = (colMap.uld >= 0 ? String(row[colMap.uld] || "") : String(row[4] || "")).trim().toUpperCase();
    if (!uldNo || uldNo === "ULD NO") continue;
    const cont = (colMap.cont >= 0 ? String(row[colMap.cont] || "") : String(row[3] || "")).trim().toUpperCase();
    const gross = numVal(colMap.gross >= 0 ? row[colMap.gross] : row[6]);
    const uldType = (colMap.uldType >= 0 ? String(row[colMap.uldType] || "") : String(row[8] || "")).trim().toUpperCase();
    const urmk = (colMap.urmk >= 0 ? String(row[colMap.urmk] || "") : String(row[9] || "")).trim().toUpperCase();
    const udst = (colMap.udst >= 0 ? String(row[colMap.udst] || "") : String(row[5] || "")).trim().toUpperCase();
    const flt = colMap.flt >= 0 ? normFlt(row[colMap.flt]) : "";
    const dat = colMap.dat >= 0 ? String(row[colMap.dat] || "").trim() : "";

    const isMtStack = urmk.includes("MT") && urmk.includes("STACK");
    const prefix = uldNo.slice(0, 3);
    const tare = (cont === "BULK" || uldNo === "BULK")
      ? 0
      : (ULD_TARE_MAP[prefix] ?? ULD_TARE_MAP[uldType] ?? 90);
    const net = isMtStack ? 0 : Math.max(0, gross - tare);

    rows.push({ cont, uldNo, udst, gross, tare, net, uldType, urmk, isMtStack, flt, dat });
  }
  return rows;
}

function parseBuildupGrid(grid) {
  let hdrIdx = -1;
  let colMap = {};
  for (let r = 0; r < Math.min(grid.length, 15); r++) {
    const row = (grid[r] || []).map((x) => String(x || "").trim().toUpperCase());
    const idxUld = row.indexOf("ULD");
    const idxMawb = row.findIndex((x) => x === "MAWB" || x === "AWB");
    const idxPcs = row.findIndex((x) => x === "PCS" || x === "PIECES");
    if (idxUld !== -1 && idxMawb !== -1 && idxPcs !== -1) {
      hdrIdx = r;
      colMap = {
        uld: idxUld,
        mawb: idxMawb,
        des: row.indexOf("DES") !== -1 ? row.indexOf("DES") : row.indexOf("DST"),
        pcs: idxPcs,
        wgt: row.indexOf("WGT") !== -1 ? row.indexOf("WGT") : row.indexOf("WT"),
        shc: row.indexOf("SHC") !== -1 ? row.indexOf("SHC") : row.indexOf("SCC")
      };
      break;
    }
  }

  const items = [];
  const start = hdrIdx !== -1 ? hdrIdx + 1 : 0;
  for (let r = start; r < grid.length; r++) {
    const row = grid[r] || [];
    const uld = (colMap.uld >= 0 ? String(row[colMap.uld] || "") : String(row[0] || "")).trim().toUpperCase();
    const mawb = (colMap.mawb >= 0 ? String(row[colMap.mawb] || "") : String(row[1] || "")).trim();
    if (!uld || !mawb || uld === "ULD" || !/\d{8,}/.test(normAwb(mawb))) continue;
    items.push({
      uld,
      mawb,
      dst: (colMap.des >= 0 ? String(row[colMap.des] || "") : String(row[2] || "")).trim().toUpperCase(),
      pcs: numVal(colMap.pcs >= 0 ? row[colMap.pcs] : row[3]),
      wgt: numVal(colMap.wgt >= 0 ? row[colMap.wgt] : row[4]),
      shc: (colMap.shc >= 0 ? String(row[colMap.shc] || "") : String(row[5] || "")).trim().toUpperCase()
    });
  }
  return items;
}

// =========================================================================
// 4. 스케줄 데이터 파싱 · IN/B↔OUT/B 등록기호 매칭 · 시간정렬 · 스마트검색
// =========================================================================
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

function getRowDateDayNumber(r) {
  const dc = String(r["일자코드"] || "").replace(/\D/g, "");
  if (dc.length === 8) {
    const y = parseInt(dc.slice(0, 4), 10);
    const m = parseInt(dc.slice(4, 6), 10);
    const d = parseInt(dc.slice(6, 8), 10);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  }
  const kst = new Date(Date.now() + 9 * 3600000);
  const kstToday = Math.floor(Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate()) / 86400000);

  const dStr = String(r["일자"] || "");
  if (dStr.includes("어제")) return kstToday - 1;
  if (dStr.includes("오늘")) return kstToday;
  if (dStr.includes("내일")) return kstToday + 1;
  const plusM = dStr.match(/\+(\d+)\s*일/);
  if (plusM) return kstToday + parseInt(plusM[1], 10);
  const minusM = dStr.match(/-(\d+)\s*일/);
  if (minusM) return kstToday - parseInt(minusM[1], 10);

  const md = dStr.match(/(\d{1,2})\/(\d{1,2})/);
  if (md) {
    const m = parseInt(md[1], 10);
    const d = parseInt(md[2], 10);
    let y = kst.getUTCFullYear();
    const curM = kst.getUTCMonth() + 1;
    if (curM === 12 && m === 1) y += 1;
    else if (curM === 1 && m === 12) y -= 1;
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  }
  return kstToday;
}

function getRowSortMinutes(r) {
  const dayNum = getRowDateDayNumber(r);
  const tStr = String(r["STD/A"] || r["ETD/A"] || "").trim();
  const tm = tStr.match(/(\d{1,2}):(\d{2})/);
  const mins = tm ? (parseInt(tm[1], 10) * 60 + parseInt(tm[2], 10)) : 0;
  return dayNum * 1440 + mins;
}

function isInboundRow(r) {
  const b = (r["구분"] || "").trim().toUpperCase();
  return b === "INBOUND" || b === "ARR" || b === "도착";
}

function isOutboundRow(r) {
  const b = (r["구분"] || "").trim().toUpperCase();
  return b === "OUTBOUND" || b === "DEP" || b === "출발" || b === "";
}

function buildInboundMapByReg(inboundRows) {
  const map = new Map();
  for (const r of inboundRows) {
    const reg = (r["등록기호"] || "").trim().toUpperCase();
    if (!reg || reg === "-") continue;
    if (!map.has(reg)) map.set(reg, []);
    map.get(reg).push({ row: r, min: getRowSortMinutes(r) });
  }
  for (const list of map.values()) {
    list.sort((a, b) => a.min - b.min);
  }
  return map;
}

function findMatchingInbound(outRow, inboundByReg) {
  const reg = (outRow["등록기호"] || "").trim().toUpperCase();
  if (!reg || reg === "-") return null;
  const candidates = inboundByReg.get(reg);
  if (!candidates || candidates.length === 0) return null;

  const outMin = getRowSortMinutes(outRow);
  let best = null;
  for (const c of candidates) {
    if (c.min <= outMin && (outMin - c.min) <= 2880) {
      best = c.row;
    }
  }
  return best;
}

// 스마트 검색 (c8 → C87117만 / tk → TKS 공항 오탐 방지)
function matchRowKeyword(r, kw) {
  if (!r || !kw) return false;
  const code = (r["항공사코드"] || "").toLowerCase().trim();
  const flt = normFlt(r["편명"]).toLowerCase();
  const fltSuffix = (code && flt.startsWith(code)) ? flt.slice(code.length) : flt;
  const reg = (r["등록기호"] || "").toLowerCase().replace(/\s+/g, "");
  const ac = (r["기종"] || "").toLowerCase().replace(/\s+/g, "");
  const org = (r["출발지"] || "").toLowerCase().trim();
  const dst = (r["도착지"] || "").toLowerCase().trim();

  if (code && (code === kw || (kw.length === 1 && code.startsWith(kw)))) return true;
  if (flt.startsWith(kw)) return true;
  if (/^\d+$/.test(kw) && fltSuffix.includes(kw)) return true;
  if (reg && reg !== "-" && (kw.length <= 2 ? reg.startsWith(kw) : reg.includes(kw))) return true;
  if (org === kw || dst === kw) return true;
  if (kw.length >= 2 && ac.startsWith(kw)) return true;
  if (kw.length >= 3 && (ac.includes(kw) || org.includes(kw) || dst.includes(kw))) return true;
  return false;
}

// =========================================================================
// 5. 메인 화면 렌더 (IN/B ↔ OUT/B 스케줄 10줄 + 저장 목록 + 작업대)
// =========================================================================
function createDefaultState() {
  const today = new Date();
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const d15 = `${String(today.getDate()).padStart(2, "0")}${months[today.getMonth()]}`;
  return {
    id: "",
    mode: "BULK",
    weather: "일반",
    airlineCode: "",
    airlineName: "",
    flightNo: "",
    flightDate: d15,
    aircraft: "",
    reg: "",
    std: "",
    atd: "",
    dest: "",
    dest2: "",
    chkr: "",
    mfstr: "",
    lm: "김명일",
    edi: "",
    icnCgo: 0,
    mailWt: 0,
    tsCgo: 0,
    bupWt: 0,
    subCgo: 0,
    subMail: 0,
    subTs: 0,
    subBup: 0,
    mfstAwbCount: 0,
    irrCount: 0,
    prtl1: 0,
    prtl2: 0,
    prtl3: 0,
    prtlLast: 0,
    grossWt: 0,
    tareWt: 0,
    specialLoad: "",
    tsMailNote: "",
    remarks: "",
    manifestItems: [],
    wtslipRows: [],
    buildupItems: []
  };
}

let activeStn = createDefaultState();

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
          📂 STATION FILE (CSV) 열기
          <input type="file" id="sf-csv-file" accept=".csv,.txt" class="hidden" />
        </label>
        <button type="button" class="btn btn-outline" id="sf-btn-new-reset">+ 빈 양식 새로 작성</button>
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
        <option value="화물">화물기</option>
        <option value="여객">여객기</option>
      </select>
      <label style="font-size:13px; display:flex; align-items:center; gap:5px; cursor:pointer;">
        <input type="checkbox" id="sf-no-cs" checked /> 코드쉐어 제외
      </label>
      <label style="font-size:13px; display:flex; align-items:center; gap:5px; cursor:pointer;">
        <input type="checkbox" id="sf-foreign-only" checked /> 외항기만 (KE 제외)
      </label>
      <input type="text" id="sf-search" placeholder="편명(예: C8, TK, 8004) / 등록기호 / 기종 / 목적지 검색" style="flex:1; min-width:210px; padding:8px; border:1px solid var(--border); border-radius:4px;" />
      <span id="sf-count" style="font-size:12.5px; color:var(--text-muted);"></span>
    </div>

    <!-- 스케줄 테이블 (좌: IN/B, 우: OUT/B, 등록기호 1:1 매칭 + 단독 편 모두 날짜/시간순 표시) -->
    <div class="card" style="margin-bottom:18px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
        <h4 style="margin:0; border:none; padding:0;">✈ 운항 스케줄 리스트 (좌: IN/B ↔ 우: OUT/B 등록기호 매칭 · 시간순 · OUT/B [작성] 클릭 시 자동 입력)</h4>
        <span id="sf-updated-at" style="font-size:12px; color:var(--text-muted);"></span>
      </div>
      <div class="table-wrap sf-schedule-wrap">
        <table class="data-table sf-split-table" style="font-size:12px; white-space:nowrap;">
          <thead>
            <tr>
              <th colspan="7" style="background:#EEF2FF; color:#1E3A8A; text-align:center; border-right:2px solid #94A3B8;">IN / B (입항)</th>
              <th rowspan="2" style="background:#F8FAFC; color:#0F172A; text-align:center; vertical-align:middle; border-right:2px solid #94A3B8;">등록기호</th>
              <th colspan="8" style="background:#ECFEFF; color:#0E7490; text-align:center;">OUT / B (출항 · 수출작업)</th>
            </tr>
            <tr>
              <th style="background:#F8FAFC;">일자</th>
              <th style="background:#F8FAFC;">편명</th>
              <th style="background:#F8FAFC;">기종</th>
              <th style="background:#F8FAFC;">구간</th>
              <th style="background:#F8FAFC;">STA/ETA</th>
              <th style="background:#F8FAFC;">주기장</th>
              <th style="background:#F8FAFC; border-right:2px solid #94A3B8;">현황</th>
              <th style="background:#F8FAFC;">일자</th>
              <th style="background:#F8FAFC;">편명</th>
              <th style="background:#F8FAFC;">기종</th>
              <th style="background:#F8FAFC;">구간</th>
              <th style="background:#F8FAFC;">STD/ETD</th>
              <th style="background:#F8FAFC;">주기장</th>
              <th style="background:#F8FAFC;">현황</th>
              <th style="background:#F8FAFC;">작업</th>
            </tr>
          </thead>
          <tbody id="sf-schedule-tbody"></tbody>
        </table>
      </div>
    </div>

    <!-- 저장된 Station File 목록 -->
    <div class="card" style="margin-bottom:18px;">
      <h4>📌 저장된 Station File 기록 (${savedFiles.length}건)</h4>
      ${savedFiles.length === 0 ? `<p style="font-size:13px; color:var(--text-muted); margin:0;">아직 저장된 Station File이 없습니다. 아래 작업대에서 작성 후 저장하세요.</p>` : `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>일자</th><th>유형</th><th>항공사</th><th>편명</th><th>기종/Reg</th><th>목적지</th><th>STD</th><th>TTL CGO</th><th>건수</th><th>관리</th></tr></thead>
          <tbody>
            ${savedFiles.map((f) => `
              <tr>
                <td>${esc(f.flightDate)}</td>
                <td><span class="badge badge-cargo">${esc(f.mode || "BULK")}</span></td>
                <td><span class="badge badge-code">${esc(f.airlineCode)}</span> ${esc(f.airlineName)}</td>
                <td><strong>${esc(f.flightNo)}</strong></td>
                <td>${esc(f.aircraft || "-")} / ${esc(f.reg || "-")}</td>
                <td>${esc(f.dest || f.route || "-")}</td>
                <td>${esc(f.std || "-")}</td>
                <td>${fmtNum((Number(f.icnCgo) || 0) + (Number(f.mailWt) || 0) + (Number(f.tsCgo) || 0) + (Number(f.bupWt) || 0))} kg</td>
                <td>${f.mfstAwbCount ?? "-"}</td>
                <td>
                  <button type="button" class="btn btn-sky btn-sm sf-open-saved" data-id="${esc(f.id)}">불러오기</button>
                  ${admin ? `<button type="button" class="btn btn-danger btn-sm sf-del-saved" data-id="${esc(f.id)}">삭제</button>` : ""}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>`}
    </div>

    <div class="card" id="sf-workbench"></div>
  `;

  const renderTable = () => {
    const day = document.getElementById("sf-day").value;
    const ftype = document.getElementById("sf-type").value;
    const noCs = document.getElementById("sf-no-cs").checked;
    const foreignOnly = document.getElementById("sf-foreign-only").checked;
    const kw = document.getElementById("sf-search").value.trim().toLowerCase().replace(/\s+/g, "");

    const baseFilter = (r) => {
      if (ftype !== "ALL" && r["여객/화물"] !== ftype) return false;
      if (noCs && r._is_cs) return false;
      if (foreignOnly && (r["항공사코드"] || "").toUpperCase() === "KE") return false;
      return true;
    };

    const inboundPool = cachedScheduleRows.filter((r) => isInboundRow(r) && baseFilter(r));
    const inboundByReg = buildInboundMapByReg(inboundPool);
    const matchedInSet = new Set();

    const outboundsAll = cachedScheduleRows.filter((r) => isOutboundRow(r) && baseFilter(r));
    const rowsPaired = [];

    for (const outRow of outboundsAll) {
      const inRow = findMatchingInbound(outRow, inboundByReg);
      if (inRow) matchedInSet.add(inRow);
      rowsPaired.push({ inRow, outRow });
    }

    // 매칭되지 않은 단독 IN/B (등록기호 없거나 매칭되는 OUT/B 없는 편)도 모두 포함
    for (const inRow of inboundPool) {
      if (!matchedInSet.has(inRow)) {
        rowsPaired.push({ inRow, outRow: null });
      }
    }

    const filteredPairs = rowsPaired.filter(({ inRow, outRow }) => {
      if (day !== "ALL") {
        const matchOutDay = outRow && (outRow["일자"] || "").includes(day);
        const matchInDay = inRow && (inRow["일자"] || "").includes(day);
        if (!matchOutDay && !matchInDay) return false;
      }
      if (kw) {
        if (!matchRowKeyword(outRow, kw) && !matchRowKeyword(inRow, kw)) return false;
      }
      return true;
    });

    // 날짜 + 시간 순 오름차순 정렬
    filteredPairs.sort((a, b) => {
      const getPairMin = (p) => {
        if (day !== "ALL") {
          if (p.outRow && (p.outRow["일자"] || "").includes(day)) return getRowSortMinutes(p.outRow);
          if (p.inRow && (p.inRow["일자"] || "").includes(day)) return getRowSortMinutes(p.inRow);
        }
        return p.outRow ? getRowSortMinutes(p.outRow) : getRowSortMinutes(p.inRow);
      };
      return getPairMin(a) - getPairMin(b);
    });

    const outCnt = filteredPairs.filter((p) => p.outRow).length;
    const inOnlyCnt = filteredPairs.filter((p) => !p.outRow).length;
    document.getElementById("sf-count").textContent = `${filteredPairs.length}행 표시 중 (출항 ${outCnt} · 단독입항 ${inOnlyCnt} / 전체 DB ${cachedScheduleRows.length}편)`;
    document.getElementById("sf-updated-at").textContent = cachedUpdatedAt ? `DB 갱신: ${cachedUpdatedAt}` : "";
    const tbody = document.getElementById("sf-schedule-tbody");
    if (filteredPairs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="16" style="text-align:center; padding:24px; color:var(--text-muted);">상단 [airpulse-db 스케줄 가져오기] 또는 [CSV 파일 열기]로 스케줄을 불러오세요.</td></tr>`;
      return;
    }

    const fmtStatus = (st) => st === "지연" ? `<span class="badge badge-delay">지연</span>` : esc(st || "-");
    const fmtTmPair = (t1, t2) => {
      const a = t1 || "-";
      return (t2 && t2 !== t1) ? `${esc(a)} <span style="color:#0284C7;">(${esc(t2)})</span>` : esc(a);
    };

    tbody.innerHTML = filteredPairs.slice(0, 400).map(({ inRow, outRow }, idx) => {
      const sfKey = outRow ? makeSfKey(outRow["일자코드"] || outRow["일자"], outRow["편명"]) : "";
      const hasSaved = sfKey && savedMap.has(sfKey);
      const reg = ((outRow && outRow["등록기호"]) || (inRow && inRow["등록기호"]) || "-").toUpperCase();

      return `
        <tr>
          <td style="color:var(--text-muted);">${inRow ? esc(inRow["일자"]) : "-"}</td>
          <td>${inRow ? `<strong>${esc(inRow["편명"])}</strong>` : "-"}</td>
          <td>${inRow ? esc(inRow["기종"] || "-") : "-"}</td>
          <td>${inRow ? `${esc(inRow["출발지"])}→${esc(inRow["도착지"])}` : "-"}</td>
          <td>${inRow ? fmtTmPair(inRow["STD/A"], inRow["ETD/A"]) : "-"}</td>
          <td>${inRow ? esc(inRow["주기장"] || "-") : "-"}</td>
          <td style="border-right:2px solid #CBD5E1;">${inRow ? fmtStatus(inRow["현황"]) : "-"}</td>

          <td style="text-align:center; font-weight:700; background:#F8FAFC; border-right:2px solid #CBD5E1;">${esc(reg)}</td>

          <td>${outRow ? esc(outRow["일자"]) : "-"}</td>
          <td>${outRow ? `<strong>${esc(outRow["편명"])}</strong>` : "-"}</td>
          <td>${outRow ? esc(outRow["기종"] || "-") : "-"}</td>
          <td>${outRow ? `${esc(outRow["출발지"])}→${esc(outRow["도착지"])}` : "-"}</td>
          <td>${outRow ? fmtTmPair(outRow["STD/A"], outRow["ETD/A"]) : "-"}</td>
          <td>${outRow ? esc(outRow["주기장"] || "-") : "-"}</td>
          <td>${outRow ? fmtStatus(outRow["현황"]) : "-"}</td>
          <td>
            ${outRow ? `
              <button type="button" class="btn ${hasSaved ? "btn-navy" : "btn-sky"} btn-sm sf-row-write" data-idx="${idx}">
                ${hasSaved ? "불러오기" : "작성"}
              </button>
            ` : `<span style="color:var(--text-muted);">-</span>`}
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".sf-row-write").forEach((btn) => {
      btn.onclick = () => {
        const r = filteredPairs[Number(btn.dataset.idx)].outRow;
        if (!r) return;
        const key = makeSfKey(r["일자코드"] || r["일자"], r["편명"]);
        if (savedMap.has(key)) {
          activeStn = { ...createDefaultState(), ...savedMap.get(key) };
        } else {
          activeStn = {
            ...createDefaultState(),
            id: key,
            mode: guessMode(r["항공사코드"], r["기종"], r["등록기호"]),
            airlineCode: (r["항공사코드"] || "").toUpperCase(),
            airlineName: r["항공사명"] || "",
            flightNo: normFlt(r["편명"]),
            flightDate: fmtDate15DEC(r["일자"]) || r["일자"],
            aircraft: r["기종"] || "",
            reg: (r["등록기호"] || "").toUpperCase(),
            std: (r["STD/A"] || "").replace(":", ""),
            dest: (r["도착지"] || "").toUpperCase()
          };
        }
        renderWorkbench(emailReqs, admin);
        document.getElementById("sf-workbench").scrollIntoView({ behavior: "smooth" });
      };
    });
  };

  renderTable();
  renderWorkbench(emailReqs, admin);

  ["sf-day", "sf-type", "sf-no-cs", "sf-foreign-only"].forEach((id) => {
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
    if (rows.length === 0) alert("airpulse-db에서 데이터를 가져오지 못했습니다.");
    renderTable();
  };

  document.getElementById("sf-csv-file").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    cachedScheduleRows = parseScheduleData(await file.text());
    renderTable();
  };

  document.getElementById("sf-btn-new-reset").onclick = () => {
    activeStn = createDefaultState();
    renderWorkbench(emailReqs, admin);
    document.getElementById("sf-workbench").scrollIntoView({ behavior: "smooth" });
  };

  container.querySelectorAll(".sf-open-saved").forEach((b) => {
    b.onclick = () => {
      const saved = savedMap.get(b.dataset.id);
      if (saved) {
        activeStn = { ...createDefaultState(), ...saved };
        renderWorkbench(emailReqs, admin);
        document.getElementById("sf-workbench").scrollIntoView({ behavior: "smooth" });
      }
    };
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
    const r = params.flight;
    const key = makeSfKey(r["일자코드"] || r["일자"], r["편명"]);
    activeStn = savedMap.has(key)
      ? { ...createDefaultState(), ...savedMap.get(key) }
      : {
          ...createDefaultState(),
          id: key,
          mode: guessMode(r["항공사코드"], r["기종"], r["등록기호"]),
          airlineCode: (r["항공사코드"] || "").toUpperCase(),
          airlineName: r["항공사명"] || "",
          flightNo: normFlt(r["편명"]),
          flightDate: fmtDate15DEC(r["일자"]) || r["일자"],
          aircraft: r["기종"] || "",
          reg: (r["등록기호"] || "").toUpperCase(),
          std: (r["STD/A"] || "").replace(":", ""),
          dest: (r["도착지"] || "").toUpperCase()
        };
    renderWorkbench(emailReqs, admin);
  }
}

function makeSfKey(dateStr, flightNo) {
  return `${(dateStr || "dt").replace(/[^a-zA-Z0-9가-힣]/g, "")}_${normFlt(flightNo)}`;
}

function guessMode(code, acType, reg) {
  const c = (code || "").toUpperCase();
  const ac = (acType || "").toUpperCase();
  const r = (reg || "").toUpperCase();
  if (c === "NX") return AIRLINE_SHEETS.NX.regUld.includes(r) || ac.includes("321") ? "ULD" : "BULK";
  if (c === "HX") return AIRLINE_SHEETS.HX.regA321.includes(r) || ac.includes("321") || ac.includes("33") ? "ULD" : "BULK";
  if (/77|78|74|33|35|38|321|32Q/.test(ac)) return "ULD";
  return "BULK";
}

async function matchScheduleByFlight(flightNo, dateRaw) {
  const rows = await loadAirpulseSchedule(false);
  if (!rows.length || !flightNo) return null;
  const targetFlt = normFlt(flightNo);
  const d15 = fmtDate15DEC(dateRaw);
  const outbounds = rows.filter((r) => isOutboundRow(r) && !r._is_cs);
  const exact = outbounds.find((r) => normFlt(r["편명"]) === targetFlt && d15 && fmtDate15DEC(r["일자"]) === d15);
  return exact || outbounds.find((r) => normFlt(r["편명"]) === targetFlt) || null;
}

// =========================================================================
// 6. STATION FILE 작업대 + 실시간 계산 + 미리보기 + 인쇄
// =========================================================================
function renderWorkbench(emailReqs, admin) {
  const wb = document.getElementById("sf-workbench");
  if (!wb) return;
  const s = activeStn;
  const code = (s.airlineCode || s.flightNo.slice(0, 2) || "").toUpperCase();
  const activeAlerts = code
    ? emailReqs.filter((r) => r.status !== "종료" && r.airlineCode.toUpperCase() === code)
    : [];

  wb.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-bottom:2px solid var(--navy); padding-bottom:10px; margin-bottom:14px;">
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <h3 style="margin:0; color:var(--navy);">📝 STATION FILE 작성기</h3>
        <div class="radio-inline" style="color:var(--text-main); background:#F1F5F9; padding:5px 10px; border-radius:4px;">
          <label><input type="radio" name="stn-mode" value="NIL" ${s.mode === "NIL" ? "checked" : ""} /> <strong>CGO NIL</strong></label>
          <label><input type="radio" name="stn-mode" value="BULK" ${s.mode === "BULK" ? "checked" : ""} /> <strong>BULK 기</strong></label>
          <label><input type="radio" name="stn-mode" value="ULD" ${s.mode === "ULD" ? "checked" : ""} /> <strong>ULD 기종</strong></label>
        </div>
        <div class="radio-inline" style="color:var(--text-main); background:#F1F5F9; padding:5px 10px; border-radius:4px;">
          <label><input type="radio" name="stn-weather" value="일반" ${s.weather === "일반" ? "checked" : ""} /> 일반</label>
          <label><input type="radio" name="stn-weather" value="우기" ${s.weather === "우기" ? "checked" : ""} /> 우기</label>
        </div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${admin ? `<button type="button" class="btn btn-navy" id="stn-save-btn">💾 Station File 저장</button>` : ""}
        <button type="button" class="btn btn-sky" id="stn-print-btn">🖨 A4 인쇄하기</button>
      </div>
    </div>

    ${activeAlerts.length > 0 ? `
      <div class="alert-banner">
        <strong>⚠ [${esc(code)}] 유효한 항공사 수시 메일 요청 (${activeAlerts.length}건)</strong>
        ${activeAlerts.map((a) => `<div style="margin-top:4px;">• <strong>${esc(a.title)}</strong> (${esc(a.period)}) — <span style="font-size:12.5px;">${esc(a.content)}</span></div>`).join("")}
      </div>
    ` : ""}

    <div class="sf-work-grid">
      <div class="card" style="background:#F8FAFC;">
        <h4>1. 엑셀 파일 업로드 · 편명/스케줄 매칭</h4>

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
          <label class="btn btn-sky btn-sm" style="margin:0;">
            📄 ${s.mode === "ULD" ? "ULD MFST 엑셀 열기" : "BULK MANIFEST 엑셀 열기"}
            <input type="file" id="up-mfst-file" accept=".xls,.xlsx,.csv,.xml" class="hidden" />
          </label>
          <button type="button" class="btn btn-outline btn-sm" id="btn-match-skd">🔄 스케줄(STD/REG) 다시 매칭</button>
          ${s.mode === "ULD" ? `
            <label class="btn btn-navy btn-sm" style="margin:0;">
              ⚖ WTSLIP 열기
              <input type="file" id="up-wtslip-file" accept=".xls,.xlsx,.csv,.tsv,.txt" class="hidden" />
            </label>
            <button type="button" class="btn btn-outline btn-sm" id="btn-paste-wtslip">📋 WTSLIP 붙여넣기</button>
            <label class="btn btn-navy btn-sm" style="margin:0;">
              📦 BUILDUP 열기
              <input type="file" id="up-buildup-file" accept=".xls,.xlsx,.csv,.tsv,.txt" class="hidden" />
            </label>
            <button type="button" class="btn btn-outline btn-sm" id="btn-paste-buildup">📋 BUILDUP 붙여넣기</button>
          ` : ""}
        </div>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
          <div class="form-group" style="margin-bottom:6px;"><label>편명 (FLT)</label><input type="text" id="in-flt" value="${esc(s.flightNo)}" style="text-transform:uppercase; font-weight:700;" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>일자 (DATE)</label><input type="text" id="in-date" value="${esc(s.flightDate)}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>항공사 코드</label><input type="text" id="in-code" value="${esc(code)}" style="text-transform:uppercase;" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>기종 (A/C TYPE)</label><input type="text" id="in-ac" value="${esc(s.aircraft)}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>REG NO</label><input type="text" id="in-reg" value="${esc(s.reg)}" style="text-transform:uppercase;" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>STD / ATD</label>
            <div style="display:flex; gap:4px;">
              <input type="text" id="in-std" value="${esc(s.std)}" placeholder="STD" />
              <input type="text" id="in-atd" value="${esc(s.atd)}" placeholder="ATD" />
            </div>
          </div>
          <div class="form-group" style="margin-bottom:6px;"><label>목적지 (DEST)</label><input type="text" id="in-dest" value="${esc(s.dest)}" style="text-transform:uppercase;" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>보조 DEST (선택)</label><input type="text" id="in-dest2" value="${esc(s.dest2)}" style="text-transform:uppercase;" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>L/M · CHKR · MFSTR</label>
            <div style="display:flex; gap:4px;">
              <input type="text" id="in-lm" value="${esc(s.lm)}" title="L/M" />
              <input type="text" id="in-chkr" value="${esc(s.chkr)}" placeholder="CHKR" />
              <input type="text" id="in-mfstr" value="${esc(s.mfstr)}" placeholder="MFSTR" />
            </div>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 2fr; gap:8px; margin-top:4px;">
          <div class="form-group" style="margin-bottom:0;"><label>EDI</label><input type="text" id="in-edi" value="${esc(s.edi)}" /></div>
          <div class="form-group" style="margin-bottom:0;"><label>7C T/S MAIL 비고 (선택)</label><input type="text" id="in-tsmail" value="${esc(s.tsMailNote)}" placeholder="예: T/S MAIL : 2PCS / 45KG" /></div>
        </div>
      </div>

      <div class="card" style="background:#F8FAFC;">
        <h4>2. 중량 (CGO + MAIL = TTL) · 건수 · PRTL · SPCL</h4>
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px;">
          <div class="form-group" style="margin-bottom:6px;"><label>ICN CGO (kg)</label><input type="number" step="any" id="in-icncgo" value="${s.icnCgo}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label style="color:var(--sky);">MAIL (직접입력)</label><input type="number" step="any" id="in-mail" value="${s.mailWt}" style="border-color:var(--sky); font-weight:700;" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>T/S CGO (kg)</label><input type="number" step="any" id="in-tscgo" value="${s.tsCgo}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>BUP (kg)</label><input type="number" step="any" id="in-bup" value="${s.bupWt}" /></div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(6, 1fr); gap:6px;">
          <div class="form-group" style="margin-bottom:6px;"><label>MFST 건수</label><input type="number" id="in-awbcnt" value="${s.mfstAwbCount}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>IRR 건수</label><input type="number" id="in-irr" value="${s.irrCount}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>1ST PRTL</label><input type="number" id="in-p1" value="${s.prtl1}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>2ND PRTL</label><input type="number" id="in-p2" value="${s.prtl2}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>3RD PRTL</label><input type="number" id="in-p3" value="${s.prtl3}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>LAST PRTL</label><input type="number" id="in-plast" value="${s.prtlLast}" /></div>
        </div>

        ${s.mode !== "ULD" ? `
        <div style="display:grid; grid-template-columns:1fr 1fr 2fr; gap:8px;">
          <div class="form-group" style="margin-bottom:6px;"><label>GROSS WT (kg)</label><input type="number" step="any" id="in-gross" value="${s.grossWt}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>TARE WT (kg)</label><input type="number" step="any" id="in-tare" value="${s.tareWt}" /></div>
          <div class="form-group" style="margin-bottom:6px;"><label>SPCL / NOTOC 요약</label><input type="text" id="in-spcl" value="${esc(s.specialLoad)}" placeholder="예: ELI 2건, RMD 1건" /></div>
        </div>` : `
        <div class="form-group" style="margin-bottom:6px;">
          <label>SPCL / NOTOC 요약 (ULD MFST SCC 자동 추출 + 수동 보완)</label>
          <input type="text" id="in-spcl" value="${esc(s.specialLoad)}" />
        </div>`}

        <div class="form-group" style="margin-bottom:0;">
          <label>추가 메모 / 특이사항 (Remarks)</label>
          <input type="text" id="in-rem" value="${esc(s.remarks)}" placeholder="현장 인수인계 및 비고 입력" />
        </div>
      </div>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <strong style="color:var(--navy);">📄 인쇄 미리보기 (${s.mode === "NIL" ? "OUT BOUND (NIL)" : s.mode === "ULD" ? "OUT BOUND (ULD)" : "OUT BOUND (BULK)"})</strong>
      <span style="font-size:12px; color:var(--text-muted);">위 값을 변경하거나 파일을 올리면 아래 출력 양식에 즉시 반영됩니다.</span>
    </div>
    <div class="stn-preview-wrap">
      <div id="sf-print-sheet" class="stn-sheet"></div>
    </div>
  `;

  renderPrintPreview();

  wb.querySelectorAll('input[name="stn-mode"]').forEach((r) => {
    r.onchange = () => {
      activeStn.mode = r.value;
      renderWorkbench(emailReqs, admin);
    };
  });
  wb.querySelectorAll('input[name="stn-weather"]').forEach((r) => {
    r.onchange = () => {
      activeStn.weather = r.value;
      renderPrintPreview();
    };
  });

  const bindInput = (id, key, isNum = false, upper = false) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.oninput = () => {
      activeStn[key] = isNum ? numVal(el.value) : (upper ? el.value.toUpperCase() : el.value);
      if (id === "in-flt" && !document.getElementById("in-code").value.trim()) {
        activeStn.airlineCode = normFlt(el.value).slice(0, 2);
      }
      renderPrintPreview();
    };
  };
  bindInput("in-flt", "flightNo", false, true);
  bindInput("in-date", "flightDate");
  bindInput("in-code", "airlineCode", false, true);
  bindInput("in-ac", "aircraft");
  bindInput("in-reg", "reg", false, true);
  bindInput("in-std", "std");
  bindInput("in-atd", "atd");
  bindInput("in-dest", "dest", false, true);
  bindInput("in-dest2", "dest2", false, true);
  bindInput("in-lm", "lm");
  bindInput("in-chkr", "chkr");
  bindInput("in-mfstr", "mfstr");
  bindInput("in-edi", "edi");
  bindInput("in-tsmail", "tsMailNote");
  bindInput("in-icncgo", "icnCgo", true);
  bindInput("in-mail", "mailWt", true);
  bindInput("in-tscgo", "tsCgo", true);
  bindInput("in-bup", "bupWt", true);
  bindInput("in-awbcnt", "mfstAwbCount", true);
  bindInput("in-irr", "irrCount", true);
  bindInput("in-p1", "prtl1", true);
  bindInput("in-p2", "prtl2", true);
  bindInput("in-p3", "prtl3", true);
  bindInput("in-plast", "prtlLast", true);
  bindInput("in-gross", "grossWt", true);
  bindInput("in-tare", "tareWt", true);
  bindInput("in-spcl", "specialLoad");
  bindInput("in-rem", "remarks");

  document.getElementById("btn-match-skd").onclick = async () => {
    const matched = await matchScheduleByFlight(activeStn.flightNo, activeStn.flightDate);
    if (!matched) {
      alert("airpulse-db 스케줄에서 일치하는 편명을 찾지 못했습니다. 먼저 상단 [airpulse-db 스케줄 가져오기]를 눌러주세요.");
      return;
    }
    activeStn.airlineCode = (matched["항공사코드"] || "").toUpperCase();
    activeStn.airlineName = matched["항공사명"] || "";
    activeStn.aircraft = matched["기종"] || activeStn.aircraft;
    activeStn.reg = (matched["등록기호"] || activeStn.reg).toUpperCase();
    activeStn.std = (matched["STD/A"] || activeStn.std).replace(":", "");
    activeStn.dest = (matched["도착지"] || activeStn.dest).toUpperCase();
    renderWorkbench(emailReqs, admin);
  };

  document.getElementById("up-mfst-file").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const grid = await readFileAsGrid(file);
      if (activeStn.mode === "ULD") {
        const res = parseUldManifestGrid(grid);
        applyParsedManifest(res, true);
      } else {
        const res = parseBulkManifestGrid(grid);
        applyParsedManifest(res, false);
      }
      if (activeStn.flightNo) {
        const matched = await matchScheduleByFlight(activeStn.flightNo, activeStn.flightDate);
        if (matched) {
          activeStn.airlineCode = (matched["항공사코드"] || activeStn.airlineCode).toUpperCase();
          activeStn.airlineName = matched["항공사명"] || activeStn.airlineName;
          activeStn.aircraft = matched["기종"] || activeStn.aircraft;
          activeStn.reg = (matched["등록기호"] || activeStn.reg).toUpperCase();
          activeStn.std = (matched["STD/A"] || activeStn.std).replace(":", "");
          activeStn.dest = (matched["도착지"] || activeStn.dest).toUpperCase();
        }
      }
      renderWorkbench(emailReqs, admin);
    } catch (err) {
      alert("MANIFEST 파싱 오류: " + err.message);
    }
  };

  document.getElementById("up-wtslip-file")?.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      activeStn.wtslipRows = parseWtslipGrid(await readFileAsGrid(file));
      renderWorkbench(emailReqs, admin);
    } catch (err) {
      alert("WTSLIP 파싱 오류: " + err.message);
    }
  });
  document.getElementById("btn-paste-wtslip")?.addEventListener("click", () => {
    openModal("WTSLIP 붙여넣기", `
      <p style="font-size:12.5px; color:var(--text-muted); margin-top:0;">시스템에서 복사한 WTSLIP 표를 그대로 붙여넣으세요.</p>
      <textarea id="paste-wt-box" style="width:100%; min-height:200px; font-family:monospace; font-size:12px;"></textarea>
      <button type="button" class="btn btn-sky" id="apply-wt-paste" style="margin-top:10px;">적용</button>
    `);
    document.getElementById("apply-wt-paste").onclick = () => {
      activeStn.wtslipRows = parseWtslipGrid(parsePlainTextGrid(document.getElementById("paste-wt-box").value));
      closeModal();
      renderWorkbench(emailReqs, admin);
    };
  });

  document.getElementById("up-buildup-file")?.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      activeStn.buildupItems = parseBuildupGrid(await readFileAsGrid(file));
      renderWorkbench(emailReqs, admin);
    } catch (err) {
      alert("BUILDUP 파싱 오류: " + err.message);
    }
  });
  document.getElementById("btn-paste-buildup")?.addEventListener("click", () => {
    openModal("BUILDUP 붙여넣기", `
      <p style="font-size:12.5px; color:var(--text-muted); margin-top:0;">시스템에서 복사한 BUILDUP 표를 그대로 붙여넣으세요.</p>
      <textarea id="paste-bu-box" style="width:100%; min-height:200px; font-family:monospace; font-size:12px;"></textarea>
      <button type="button" class="btn btn-sky" id="apply-bu-paste" style="margin-top:10px;">적용</button>
    `);
    document.getElementById("apply-bu-paste").onclick = () => {
      activeStn.buildupItems = parseBuildupGrid(parsePlainTextGrid(document.getElementById("paste-bu-box").value));
      closeModal();
      renderWorkbench(emailReqs, admin);
    };
  });

  document.getElementById("stn-save-btn")?.addEventListener("click", async () => {
    if (!admin) return;
    if (!activeStn.flightNo) { alert("편명을 입력해 주세요."); return; }
    const docId = activeStn.id || makeSfKey(activeStn.flightDate, activeStn.flightNo);
    const payload = {
      ...activeStn,
      id: docId,
      airlineCode: (activeStn.airlineCode || activeStn.flightNo.slice(0, 2)).toUpperCase(),
      updatedAt: new Date().toISOString().slice(0, 16).replace("T", " ")
    };
    await saveDocument("station_files", docId, payload);
    alert("Station File이 저장되었습니다.");
    refreshCurrentRoute();
  });

  document.getElementById("stn-print-btn").onclick = () => {
    let host = document.getElementById("sf-print-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "sf-print-host";
      host.style.display = "none";
      document.body.appendChild(host);
    }
    host.innerHTML = `<div class="stn-sheet">${document.getElementById("sf-print-sheet").innerHTML}</div>`;
    document.body.classList.add("print-stn-mode");
    const cleanup = () => {
      document.body.classList.remove("print-stn-mode");
      host.innerHTML = "";
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1500);
  };
}

function applyParsedManifest(res, isUld) {
  if (res.flightNo) {
    activeStn.flightNo = res.flightNo;
    activeStn.airlineCode = res.flightNo.slice(0, 2).toUpperCase();
  }
  if (res.flightDate) activeStn.flightDate = fmtDate15DEC(res.flightDate);
  if (res.dest && !activeStn.dest) activeStn.dest = res.dest;

  const items = res.items || [];
  activeStn.manifestItems = items;

  if (items.length === 0) {
    activeStn.icnCgo = 0;
    activeStn.tsCgo = 0;
    activeStn.mfstAwbCount = 0;
    activeStn.specialLoad = "";
    alert("MANIFEST에서 AWB 데이터를 찾지 못했습니다. 파일 양식을 확인해 주세요.");
    return;
  }

  let icnWt = 0;
  let tsWt = 0;
  const uniqueAwbs = new Set();
  const spclSummary = [];
  const dstSet = [];

  for (const it of items) {
    uniqueAwbs.add(normAwb(it.awb));
    if (it.dst && !dstSet.includes(it.dst)) dstSet.push(it.dst);
    if (it.org === "ICN" || !it.org) icnWt += it.wgt;
    else tsWt += it.wgt;

    const sccs = (it.scc || "").split(/[,/\s]+/).filter((x) => x && !SPECIAL_SCC_IGNORE.has(x));
    if (sccs.length > 0) spclSummary.push(`${it.dst || ""} ${sccs.join(",")} (${it.pcs}P/${it.wgt}K)`);
  }

  activeStn.icnCgo = Math.round(icnWt * 100) / 100;
  activeStn.tsCgo = Math.round(tsWt * 100) / 100;
  activeStn.mfstAwbCount = uniqueAwbs.size;
  if (!activeStn.dest && dstSet[0]) activeStn.dest = dstSet[0];
  if (dstSet.length > 1 && !activeStn.dest2) activeStn.dest2 = dstSet[1];
  activeStn.specialLoad = spclSummary.length > 0 ? spclSummary.slice(0, 4).join(" / ") : "";
  activeStn.mode = isUld ? "ULD" : "BULK";
}

// =========================================================================
// 7. 실시간 미리보기 HTML 생성 (NIL / BULK / ULD 3종 양식)
// =========================================================================
function renderPrintPreview() {
  const sheet = document.getElementById("sf-print-sheet");
  if (!sheet) return;
  const s = activeStn;
  const code = (s.airlineCode || s.flightNo.slice(0, 2) || "").toUpperCase();
  const sheetData = AIRLINE_SHEETS[code] || { notes: ["", "", "", "", "", ""], checks: ["* CBA CHECK", "* FINALIZE FLIGHT", "", "", "", "", "", "", "", ""] };

  const ttlMain = (s.icnCgo || 0) + (s.mailWt || 0) + (s.tsCgo || 0) + (s.bupWt || 0);
  const ttlSub = (s.subCgo || 0) + (s.subMail || 0) + (s.subTs || 0) + (s.subBup || 0);
  const ttlAll = ttlMain + ttlSub;
  const prtlSum = (s.prtl1 || 0) + (s.prtl2 || 0) + (s.prtl3 || 0) + (s.prtlLast || 0);
  const netShipped = Math.max(0, (s.mfstAwbCount || 0) - prtlSum);

  let statusText = `${netShipped} 건`;
  const isCgoNil = (ttlAll === 0 && (s.mfstAwbCount || 0) === 0);
  if (isCgoNil) statusText = "CGO NIL";
  else if ((s.icnCgo || 0) === 0 && (s.tsCgo || 0) === 0 && (s.bupWt || 0) === 0 && (s.mailWt || 0) > 0) statusText = "MAIL ONLY";

  const headerHtml = `
    <table class="stn-tbl">
      <colgroup>
        <col style="width:14%"><col style="width:18%"><col style="width:14%"><col style="width:18%"><col style="width:18%"><col style="width:18%">
      </colgroup>
      <tr>
        <th colspan="6" class="stn-title-main">STATION FILE</th>
      </tr>
      <tr>
        <th>FLT / DATE</th>
        <td class="stn-ctr"><strong>${esc(s.flightNo)}</strong> / ${esc(s.flightDate)}</td>
        <th>A/C TYPE</th>
        <td class="stn-ctr">${esc(s.aircraft)}</td>
        <td rowspan="3" class="stn-ctr"><strong>L / M</strong><br/>${esc(s.lm)}</td>
        <td rowspan="3" class="stn-ctr"><strong>EDI</strong><br/>${esc(s.edi)}</td>
      </tr>
      <tr>
        <th>STD / ATD</th>
        <td class="stn-ctr">${esc(s.std)}${s.atd ? ` / ${esc(s.atd)}` : ""}</td>
        <th>REG NO</th>
        <td class="stn-ctr">${esc(s.reg)}</td>
      </tr>
      <tr>
        <th>CHKR</th>
        <td class="stn-ctr">${esc(s.chkr)}</td>
        <th>MFSTR</th>
        <td class="stn-ctr">${esc(s.mfstr)}</td>
      </tr>
    </table>
  `;

  if (s.mode === "NIL") {
    const fltNorm = normFlt(s.flightNo);
    const nilChecks = code === "A7"
      ? ["* API 승객/승무원 명부", "* GD 출항 보고"]
      : fltNorm === "MU2018"
      ? ["* DEADLOAD TOTAL PCS & DEADLOAD W/T & MFST W/T CHECK", "* FINALIZE 전 출항일자 상호 CROSS CHECK ( WEH )"]
      : ["* CBA CHECK", "* FINALIZE FLIGHT"];

    sheet.innerHTML = `
      ${headerHtml}
      <table class="stn-tbl">
        <tr><th colspan="6" class="stn-sec-title">OAL LOAD</th></tr>
        <tr><th>DEST</th><th>ICN CGO</th><th>MAIL</th><th>T/S</th><th>BUP</th><th>TTL</th></tr>
        <tr>
          <td class="stn-ctr"><strong>${esc(s.dest)}</strong></td>
          <td class="stn-num">0</td><td class="stn-num">0</td><td class="stn-num">0</td><td class="stn-num">0</td><td class="stn-num">0</td>
        </tr>
        <tr><th>FFM</th><td colspan="5"></td></tr>
        <tr><th>DEADLOAD</th><td colspan="5"></td></tr>
        <tr><td colspan="6" class="stn-nil-box">CGO NIL</td></tr>
      </table>
      <table class="stn-tbl">
        <tr><th colspan="2" class="stn-sec-title">◇ 확인 사항 ◇</th></tr>
        ${nilChecks.map((c) => `<tr><td style="width:90%">${esc(c)}</td><td class="stn-ctr"><strong>V</strong></td></tr>`).join("")}
        ${s.remarks ? `<tr><td colspan="2"><strong>REMARKS:</strong> ${esc(s.remarks)}</td></tr>` : ""}
      </table>
    `;
    return;
  }

  const notesRows = (sheetData.notes || []).slice(0, 6);
  const checkRows = isCgoNil
    ? ["* CBA CHECK", "* FINALIZE FLIGHT"]
    : (sheetData.checks || []).filter((x) => x).slice(0, 10);

  let row20Text = "";
  if (code === "7C" && (s.mailWt || 0) > 0) row20Text = s.tsMailNote || `T/S MAIL : ${fmtNum(s.mailWt)} KG`;
  else if (code === "HH") row20Text = "PMC";
  else if (code === "NX" && AIRLINE_SHEETS.NX.regUld.includes((s.reg || "").toUpperCase())) row20Text = "AKH.PKC";

  if (s.mode === "BULK") {
    const netWt = (s.grossWt || 0) - (s.tareWt || 0);
    const diffWt = netWt - ttlAll;
    sheet.innerHTML = `
      ${headerHtml}
      <table class="stn-tbl">
        <tr><th colspan="6" class="stn-sec-title">OAL LOAD</th></tr>
        <tr><th>DEST</th><th>ICN CGO</th><th>MAIL</th><th>T/S</th><th>BUP</th><th>TTL</th></tr>
        <tr>
          <td class="stn-ctr"><strong>${esc(s.dest)}</strong></td>
          <td class="stn-num">${fmtNum(s.icnCgo)}</td>
          <td class="stn-num">${fmtNum(s.mailWt)}</td>
          <td class="stn-num">${fmtNum(s.tsCgo)}</td>
          <td class="stn-num">${fmtNum(s.bupWt)}</td>
          <td class="stn-num"><strong>${fmtNum(ttlMain)}</strong></td>
        </tr>
        ${s.dest2 ? `
        <tr>
          <td class="stn-ctr">${esc(s.dest2)}</td>
          <td class="stn-num">${fmtNum(s.subCgo)}</td>
          <td class="stn-num">${fmtNum(s.subMail)}</td>
          <td class="stn-num">${fmtNum(s.subTs)}</td>
          <td class="stn-num">${fmtNum(s.subBup)}</td>
          <td class="stn-num">${fmtNum(ttlSub)}</td>
        </tr>` : ""}
        <tr style="background:#F8FAFC;">
          <th>TTL</th>
          <td class="stn-num">${fmtNum(s.icnCgo)}</td>
          <td class="stn-num">${fmtNum(s.mailWt)}</td>
          <td class="stn-num">${fmtNum(s.tsCgo)}</td>
          <td class="stn-num">${fmtNum(s.bupWt)}</td>
          <td class="stn-num"><strong>${fmtNum(ttlAll)} kg</strong></td>
        </tr>
      </table>

      <table class="stn-tbl">
        <tr>
          <th style="width:14%">SPCL</th>
          <td colspan="5">${esc(s.specialLoad || "-")}</td>
        </tr>
        <tr>
          <th>MFST AWB 건수</th><td class="stn-ctr"><strong>${s.mfstAwbCount}</strong></td>
          <th>IRR 건수</th><td class="stn-ctr">${s.irrCount}</td>
          <th>실선적 / 판정</th><td class="stn-ctr"><strong>${esc(statusText)}</strong></td>
        </tr>
        <tr>
          <th>FIRST PRTL</th><td class="stn-ctr">${s.prtl1}</td>
          <th>2ND / 3RD PRTL</th><td class="stn-ctr">${s.prtl2} / ${s.prtl3}</td>
          <th>LAST PRTL</th><td class="stn-ctr">${s.prtlLast}</td>
        </tr>
      </table>

      <table class="stn-tbl">
        <tr><th colspan="5" class="stn-sec-title">WEIGHT CHECK</th></tr>
        <tr><th>GROSS WT</th><th>TARE WT</th><th>NET WT</th><th>MANIFEST WT</th><th>DIFF</th></tr>
        <tr>
          <td class="stn-num">${fmtNum(s.grossWt)}</td>
          <td class="stn-num">${fmtNum(s.tareWt)}</td>
          <td class="stn-num"><strong>${fmtNum(netWt)}</strong></td>
          <td class="stn-num">${fmtNum(ttlAll)}</td>
          <td class="${Math.abs(diffWt) > 5 ? "stn-err" : "stn-ok"}">${diffWt >= 0 ? "+" : ""}${fmtNum(diffWt)}</td>
        </tr>
        ${row20Text ? `<tr><th>비고</th><td colspan="4"><strong>${esc(row20Text)}</strong></td></tr>` : ""}
      </table>

      <table class="stn-tbl">
        <tr><th class="stn-sec-title">◇ Special Notes ◇</th></tr>
        ${notesRows.filter((x) => x).map((n) => `<tr><td>${esc(n)}</td></tr>`).join("")}
        ${s.remarks ? `<tr><td><strong>* REMARKS:</strong> ${esc(s.remarks)}</td></tr>` : ""}
      </table>

      <table class="stn-tbl">
        <tr><th colspan="2" class="stn-sec-title">◇ Check Point ◇</th></tr>
        ${checkRows.map((c) => `<tr><td style="width:92%">${esc(c)}</td><td class="stn-ctr"><strong>V</strong></td></tr>`).join("")}
      </table>
    `;
    return;
  }

  const mfstByUld = new Map();
  for (const it of s.manifestItems || []) {
    const u = (it.uld || "BULK").toUpperCase();
    mfstByUld.set(u, (mfstByUld.get(u) || 0) + (it.wgt || 0));
  }

  const wtRows = s.wtslipRows || [];
  let sumGross = 0, sumTare = 0, sumNet = 0;
  const contCounts = { L: 0, "2C": 0, C: 0, BULK: 0 };
  for (const w of wtRows) {
    sumGross += w.gross;
    sumTare += w.tare;
    sumNet += w.net;
    if (!w.isMtStack) {
      if (w.cont === "L") contCounts.L++;
      else if (w.cont === "2C") contCounts["2C"]++;
      else if (w.cont === "C") contCounts.C++;
      else if (w.cont === "BULK" || w.uldNo === "BULK") contCounts.BULK++;
    }
  }
  const uldDiff = wtRows.length > 0 ? (sumNet - ttlAll) : 0;

  const vRule = (STN_VINYL_RULES[code] || STN_VINYL_RULES.DEFAULT)[s.weather || "일반"];
  const vinylTotals = {};
  for (const [ctype, cnt] of Object.entries(contCounts)) {
    if (cnt <= 0 || !vRule[ctype]) continue;
    for (const [sz, qty] of Object.entries(vRule[ctype])) {
      vinylTotals[sz] = (vinylTotals[sz] || 0) + qty * cnt;
    }
  }
  const vinylStr = Object.entries(vinylTotals).map(([sz, q]) => `${sz}: ${q}장`).join("  /  ") || "-";

  const m1Map = new Map();
  for (const it of s.manifestItems || []) {
    const k = `${(it.uld || "").toUpperCase()}|${normAwb(it.awb)}`;
    const prev = m1Map.get(k) || { uld: (it.uld || "").toUpperCase(), awb: it.awb, dst: it.dst, pcs: 0 };
    prev.pcs += it.pcs || 0;
    m1Map.set(k, prev);
  }
  const b1Map = new Map();
  for (const it of s.buildupItems || []) {
    const k = `${(it.uld || "").toUpperCase()}|${normAwb(it.mawb)}`;
    const prev = b1Map.get(k) || { uld: (it.uld || "").toUpperCase(), awb: it.mawb, dst: it.dst, pcs: 0 };
    prev.pcs += it.pcs || 0;
    b1Map.set(k, prev);
  }
  const allKeys = Array.from(new Set([...m1Map.keys(), ...b1Map.keys()])).sort();
  const recheckRows = allKeys.map((k) => {
    const m = m1Map.get(k);
    const b = b1Map.get(k);
    const match = Boolean(m && b && m.uld === b.uld && normAwb(m.awb) === normAwb(b.awb) && (!m.dst || !b.dst || m.dst === b.dst) && m.pcs === b.pcs);
    return { m, b, match };
  });
  const mismatchCnt = recheckRows.filter((r) => !r.match).length;

  sheet.innerHTML = `
    ${headerHtml}
    <table class="stn-tbl">
      <tr><th colspan="6" class="stn-sec-title">OAL LOAD</th></tr>
      <tr><th>DEST</th><th>ICN CGO</th><th>MAIL</th><th>T/S</th><th>BUP</th><th>TTL</th></tr>
      <tr>
        <td class="stn-ctr"><strong>${esc(s.dest)}</strong></td>
        <td class="stn-num">${fmtNum(s.icnCgo)}</td>
        <td class="stn-num">${fmtNum(s.mailWt)}</td>
        <td class="stn-num">${fmtNum(s.tsCgo)}</td>
        <td class="stn-num">${fmtNum(s.bupWt)}</td>
        <td class="stn-num"><strong>${fmtNum(ttlAll)} kg</strong></td>
      </tr>
    </table>

    <table class="stn-tbl">
      <tr><th style="width:14%">SPCL</th><td colspan="5">${esc(s.specialLoad || "-")}</td></tr>
      <tr>
        <th>MFST AWB 건수</th><td class="stn-ctr"><strong>${s.mfstAwbCount}</strong></td>
        <th>IRR / PRTL 합</th><td class="stn-ctr">${s.irrCount} / ${prtlSum}</td>
        <th>실선적 / 판정</th><td class="stn-ctr"><strong>${esc(statusText)}</strong></td>
      </tr>
      <tr>
        <th>ULD 현황 (${esc(s.weather)})</th>
        <td colspan="2">L:${contCounts.L} / LD6:${contCounts["2C"]} / ${code === "NX" ? "AKH" : "LD3"}:${contCounts.C} / BULK:${contCounts.BULK}</td>
        <th>비닐 사용량</th>
        <td colspan="2"><strong>${esc(vinylStr)}</strong></td>
      </tr>
    </table>

    <table class="stn-tbl">
      <tr><th colspan="6" class="stn-sec-title">WEIGHT CHECK (WTSLIP vs ULD MFST)</th></tr>
      <tr><th>GROSS WT</th><th>TARE WT</th><th>NET WT</th><th>MANIFEST WT</th><th>DIFF</th><th>RECHECK</th></tr>
      <tr>
        <td class="stn-num">${fmtNum(sumGross)}</td>
        <td class="stn-num">${fmtNum(sumTare)}</td>
        <td class="stn-num"><strong>${fmtNum(sumNet)}</strong></td>
        <td class="stn-num">${fmtNum(ttlAll)}</td>
        <td class="${Math.abs(uldDiff) > 5 ? "stn-err" : "stn-ok"}">${wtRows.length ? `${uldDiff >= 0 ? "+" : ""}${fmtNum(uldDiff)}` : "-"}</td>
        <td class="${mismatchCnt > 0 ? "stn-err" : "stn-ok"}">${recheckRows.length ? (mismatchCnt === 0 ? `ALL O (${recheckRows.length})` : `X ${mismatchCnt}건`) : "-"}</td>
      </tr>
    </table>

    <table class="stn-tbl">
      <tr><th class="stn-sec-title">◇ Special Notes ◇</th></tr>
      ${notesRows.filter((x) => x).map((n) => `<tr><td>${esc(n)}</td></tr>`).join("")}
      ${s.remarks ? `<tr><td><strong>* REMARKS:</strong> ${esc(s.remarks)}</td></tr>` : ""}
    </table>

    <table class="stn-tbl">
      <tr><th colspan="2" class="stn-sec-title">◇ Check Point ◇</th></tr>
      ${checkRows.map((c) => `<tr><td style="width:92%">${esc(c)}</td><td class="stn-ctr"><strong>V</strong></td></tr>`).join("")}
    </table>

    ${(wtRows.length > 0 || recheckRows.length > 0) ? `
    <div class="stn-page-break">
      ${wtRows.length > 0 ? `
      <table class="stn-tbl">
        <tr><th colspan="9" class="stn-sec-title">WTSLIP TABLE (자동 Tare 및 MFST 대조)</th></tr>
        <tr><th>CONT</th><th>ULD NO</th><th>DST</th><th>GROSS</th><th>TARE</th><th>NET</th><th>MFST</th><th>DIFF</th><th>URMK</th></tr>
        ${wtRows.map((w) => {
          const mWt = mfstByUld.get(w.uldNo) || 0;
          const d = w.isMtStack ? 0 : (w.net - mWt);
          return `
            <tr>
              <td class="stn-ctr">${esc(w.cont)}</td>
              <td class="stn-ctr"><strong>${esc(w.uldNo)}</strong></td>
              <td class="stn-ctr">${esc(w.udst)}</td>
              <td class="stn-num">${fmtNum(w.gross)}</td>
              <td class="stn-num">${fmtNum(w.tare)}</td>
              <td class="stn-num"><strong>${fmtNum(w.net)}</strong></td>
              <td class="stn-num">${fmtNum(mWt)}</td>
              <td class="${Math.abs(d) > 5 ? "stn-err" : "stn-ok"}">${d === 0 ? "0" : fmtNum(d)}</td>
              <td class="stn-ctr">${esc(w.urmk)}</td>
            </tr>
          `;
        }).join("")}
      </table>` : ""}

      ${recheckRows.length > 0 ? `
      <table class="stn-tbl">
        <tr><th colspan="8" class="stn-sec-title">BUILD-UP vs MANIFEST RECHECK (O / X)</th></tr>
        <tr><th colspan="3">BUILD-UP (B1)</th><th colspan="3">MANIFEST (M1)</th><th rowspan="2">DST</th><th rowspan="2">판정</th></tr>
        <tr><th>ULD</th><th>MAWB</th><th>PCS</th><th>ULD</th><th>MAWB</th><th>PCS</th></tr>
        ${recheckRows.map((r) => `
          <tr>
            <td class="stn-ctr">${esc(r.b?.uld || "-")}</td>
            <td class="stn-ctr">${esc(r.b?.mawb || "-")}</td>
            <td class="stn-num">${r.b ? r.b.pcs : "-"}</td>
            <td class="stn-ctr">${esc(r.m?.uld || "-")}</td>
            <td class="stn-ctr">${esc(r.m?.awb || "-")}</td>
            <td class="stn-num">${r.m ? r.m.pcs : "-"}</td>
            <td class="stn-ctr">${esc(r.b?.dst || r.m?.dst || "-")}</td>
            <td class="${r.match ? "stn-ok" : "stn-err"}">${r.match ? "O" : "X"}</td>
          </tr>
        `).join("")}
      </table>` : ""}
    </div>` : ""}
  `;
}