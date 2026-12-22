export const DEFAULT_MANUALS = [
  {
    id: "m-special-eli",
    category: "special",
    airlineCode: "ALL",
    title: "[Special Load] 리튬 배터리 (ELI / ELM / RLI / RLM) 조업 확인 기준",
    summary: "외항기 탑재 시 NOTOC 기재 여부, 조업 주의 및 BUP 확인 체크리스트",
    content: "1. ELI/ELM 탑재 시 패키지 손상 및 누출 여부 육안 점검 필수.\n2. 항공사별 여객기/화물기 탑재 허용 코드 상이하므로 각 외항사 규정 확인.\n3. RLI/RLM의 경우 NOTOC 기재 및 PIC 서명 확인.",
    linkUrl: "",
    updatedAt: "2026-12-10"
  },
  {
    id: "m-special-mag",
    category: "special",
    airlineCode: "ALL",
    title: "[Special Load] MAG (자성물질) / RMD (방사성물질) 핸들링 요약",
    summary: "콤파스 영향 거리 이격 및 방사성 지수(TI) 확인",
    content: "1. MAG 화물은 기내 항공전자 장비 및 나침반 이격 규정 준수.\n2. RMD(Class 7)는 Transport Index(TI) 합계 및 카테고리 라벨(I-White, II-Yellow, III-Yellow) 확인.",
    linkUrl: "",
    updatedAt: "2026-12-09"
  },
  {
    id: "m-buildup-basic",
    category: "manual",
    airlineCode: "ALL",
    title: "외항기 Export Build-up & Shoring / Tie-down 기본 절차",
    summary: "Overhang 방지, 중량물 바닥 하중 분산 및 네트 결속 기준",
    content: "1. 팔레트 베이스 면적 하중 한계 초과 시 반드시 Shoring(바닥 보강재) 시공.\n2. 돌출 화물(Overhang)은 탑승 기종 컨투어 및 도어 규격 사전 검증.",
    linkUrl: "",
    updatedAt: "2026-12-08"
  },
  {
    id: "m-airline-cv",
    category: "airline",
    airlineCode: "CV",
    title: "CV / C8 (Cargolux) Loadmaster 핸들링 규정",
    summary: "B747-8F/400F Main/Lower Deck Build-up 및 20ft/16ft 규정",
    content: "1. Main Deck / Lower Deck / 20FT.16FT / PLA.PYB / LD3 별 비닐 규정 준수.\n2. Nose Door 반입 특수화물은 사전에 Loadability 및 Shoring Plan 확인.",
    linkUrl: "",
    updatedAt: "2026-12-10"
  },
  {
    id: "m-airline-k4",
    category: "airline",
    airlineCode: "K4",
    title: "K4 (Kalitta Air) Loadmaster 핸들링 규정",
    summary: "B747F/B777F 비닐·네팅 및 중량물 결속 기준",
    content: "1. 우기/일반 기준 비닐 덮개 수량 확인.\n2. Heavy Cargo Tie-down Strap 각도 및 개수 기준 확인.",
    linkUrl: "",
    updatedAt: "2026-12-07"
  },
  {
    id: "m-contact-ops",
    category: "contact",
    airlineCode: "ALL",
    title: "외항기 CLC / OPS 비상 연락망 및 포털 링크 모음",
    summary: "주요 외항사 Load Control / Station Manager 연락처",
    content: "관리자 모드에서 실제 사내 담당자/외항사 CLC 번호와 포털 주소를 등록해 두세요.",
    linkUrl: "",
    updatedAt: "2026-12-01"
  }
];

export const DEFAULT_EMAIL_REQUESTS = [
  {
    id: "req-cv-sample",
    airlineCode: "CV",
    title: "[메일요청] 동절기 우천 시 Cover 비닐 추가 보강 요청",
    status: "진행중",
    period: "별도 공지 시까지",
    content: "메일 접수 내용: 야간 강설/우천 예보 시 Main Deck 팔레트 상단 Cover 비닐 1장 추가 작업 요청.",
    updatedAt: "2026-12-10"
  },
  {
    id: "req-tk-sample",
    airlineCode: "TK",
    title: "[메일요청] TK091 LD3 Base 비닐 적용 예외 확인",
    status: "기간한정",
    period: "~ 2026-12-20",
    content: "메일 접수 내용: 일반 날씨 기준 LD3는 Cover만 적용, 우기 시에만 2장 적용 요청.",
    updatedAt: "2026-12-09"
  }
];

export const DEFAULT_AIRCRAFT_SPECS = [
  {
    id: "ac-b747-8f",
    type: "화물기",
    model: "B747-8F",
    specKey: "b747-8f",
    imageUrl: "images/aircraft/b747-8f.png",
    specs: "전장 76.3 m / 전폭 68.5 m / 전고 19.41 m / 최대 화물탑재량 130 t / Main Deck 34 ea / Lower Deck 40 ea",
    notes: "Nose Door 장척물 탑재 가능. NCD(7 Pallets: POS A~D) / SCD(27 Pallets: POS E~X) / TTL 34 Pallets."
  },
  {
    id: "ac-b747-400erf",
    type: "화물기",
    model: "B747-400ERF",
    specKey: "b747-400erf",
    imageUrl: "images/aircraft/b747-400erf.png",
    specs: "전장 70.66 m / 전폭 64.44 m / 전고 19.41 m / 최대 화물탑재량 117.55 t / Main Deck 30 ea / Lower Deck 32 ea",
    notes: "NCD(7 Pallets: POS A~D) / SCD(23 Pallets: POS E~T) / TTL 30 Pallets."
  },
  {
    id: "ac-b777f",
    type: "화물기",
    model: "B777F",
    specKey: "b777f",
    imageUrl: "images/aircraft/b777f.png",
    specs: "전장 62.94 m / 전폭 64.8 m / 전고 18.63 m / 최대 화물탑재량 103 t / Main Deck 27 ea / Lower Deck 32 ea",
    notes: "Nose Door 없음. SCB(4 Pallets: AL/AR, PL/PR) / SCA(22 Pallets: B~M) / NCD(1 Pallet: R) / TTL 27 Pallets."
  },
  { id: "ac-pax-747-8i", type: "여객기", model: "747-8i", specKey: "747-8i", specs: "Pallet: FWD 7 / AFT 5 / TTL 12 | Container(LD3): FWD 22 / AFT 16 / TTL 38", notes: "" },
  { id: "ac-pax-777-200", type: "여객기", model: "777-200", specKey: "777-200", specs: "Pallet: FWD 6 / AFT N/A / TTL 6 | Container(LD3): FWD 18 / AFT 10 (14 without Crew Bunk) / TTL 28 (32 without Crew Bunk)", notes: "" },
  { id: "ac-pax-777-300", type: "여객기", model: "777-300", specKey: "777-300", specs: "Pallet: FWD 8 / AFT N/A / TTL 8 | Container(LD3): FWD 24 / AFT 20 / TTL 44", notes: "" },
  { id: "ac-pax-787-9", type: "여객기", model: "787-9", specKey: "787-9", specs: "Pallet: FWD 6 / AFT 5 / TTL 11 | Container(LD3): FWD 20 / AFT 16 / TTL 36", notes: "" },
  { id: "ac-pax-787-10", type: "여객기", model: "787-10", specKey: "787-10", specs: "Pallet: FWD 7 / AFT 6 / TTL 13 | Container(LD3): FWD 22 / AFT 18 / TTL 40", notes: "" },
  { id: "ac-pax-a380", type: "여객기", model: "A380", specKey: "a380", specs: "Pallet: FWD 7 / AFT 3 / TTL 10 | Container(LD3): FWD 22 / AFT 12 / TTL 34", notes: "AFT CREW REST 구역 확인" },
  { id: "ac-pax-a350-900", type: "여객기", model: "A350-900", specKey: "a350-900", specs: "Pallet: FWD 6 / AFT 5 / TTL 11 | Container(LD3): FWD 20 / AFT 16 / TTL 36", notes: "" },
  { id: "ac-pax-a330-300", type: "여객기", model: "A330-300", specKey: "a330-300", specs: "Pallet: FWD 6 / AFT 5 / TTL 11 | Container(LD3): FWD 18 / AFT 14 / TTL 32", notes: "" },
  { id: "ac-pax-a321", type: "여객기", model: "A321-NEO/CEO", specKey: "a321", specs: "Pallet: N/A | Container(LD3-45): FWD 5 (4 with ACT*) / AFT 5 (4 with ACT*) / TTL 10 (8 with ACT*)", notes: "(*) ACT : Additional Center Fuel Tank" },
  {
    id: "ac-temp-vent",
    type: "기종별 온도 및 환기",
    model: "Temperature and Ventilation system of aircraft & 생동물 수송 최적 온도",
    specKey: "temp-vent",
    specs: "화물기(B747-8F/ERF, B777F) · 여객기(9종) Ventilation/온도 범위 + Live Animals 13종 최적 온도",
    notes: "Live Animal(AVI) 및 Dry Ice(ICE) 탑재 시 기종별 Bulk/Fwd/Aft 환기 여부 확인 필수."
  }
];

export const DEFAULT_ULD_SPECS = [
  // 컨테이너 (12종)
  { id: "uld-ake", category: "컨테이너", code: "LD3 Container (AKE)", iconKey: "ake", maxCapacity: "1,588 kg (114 kg)", dimInch: "60.4 x 61.5 x 64", dimCm: "153 x 156 x 163", utility: "General Cargo", aircraft: "B747, B747F, B777, B777F, B787-9, A380, A330, A300 (Lower Deck Only)", acSpan: 4 },
  { id: "uld-rkn-nt", category: "컨테이너", code: "LD3 Refrigerated Container (RKN)", iconKey: "rkn", maxCapacity: "1,588 kg (253 kg)", dimInch: "60.4 x 61.5 x 64", dimCm: "153 x 156 x 163", utility: "Perishable, Frozen Cargo (Non - Temperature)", aircraft: "", acSpan: 0 },
  { id: "uld-rkn-t", category: "컨테이너", code: "LD3 Refrigerated Container (RKN)", iconKey: "rkn", maxCapacity: "1,588 kg (276 kg)", dimInch: "60.4 x 61.5 x 64", dimCm: "153 x 156 x 163", utility: "Perishable, Frozen Cargo - Equipped with Automated Temperature System", aircraft: "", acSpan: 0 },
  { id: "uld-alf", category: "컨테이너", code: "LD6 Container (ALF)", iconKey: "alf", maxCapacity: "3,175 kg (210 kg)", dimInch: "60.4 x 125 x 64", dimCm: "153 x 318 x 163", utility: "General Cargo", aircraft: "", acSpan: 0 },
  { id: "uld-aap", category: "컨테이너", code: "LD9 Container (AAP)", iconKey: "aap", maxCapacity: "6,033 kg (277 kg)", dimInch: "88 x 125 x 64", dimCm: "224 x 318 x 163", utility: "General Cargo", aircraft: "B747, B747F, B777, B777F, B787-9, A380, A330, A300", acSpan: 2 },
  { id: "uld-rap", category: "컨테이너", code: "LD9 Refrigerated Container (RAP)", iconKey: "rap", maxCapacity: "6,033 kg (464 kg)", dimInch: "88 x 125 x 64", dimCm: "224 x 318 x 163", utility: "Perishable, Frozen Cargo (Non - Temperature)", aircraft: "", acSpan: 0 },
  { id: "uld-ama", category: "컨테이너", code: "GM1 Container (AMA)", iconKey: "ama", maxCapacity: "6,804 kg (410 kg)", dimInch: "96 x 125 x 96", dimCm: "244 x 318 x 244", utility: "General Cargo", aircraft: "B747F (Main Deck Only)\nB777F (Center Loading Only)" },
  { id: "uld-amj", category: "컨테이너", code: "AMJ", iconKey: "amj", maxCapacity: "6,806 kg (289 kg)", dimInch: "96 x 125 x 96", dimCm: "244 x 318 x 244", utility: "General Cargo", aircraft: "B747F, B777F (1POS, SCA)" },
  { id: "uld-amx", category: "컨테이너", code: "AMX", iconKey: "amx", maxCapacity: "6,806 kg (287 kg)", dimInch: "96 x 125 x 118", dimCm: "244 x 318 x 300", utility: "General Cargo", aircraft: "B747F, B777F (1POS, SCA)" },
  { id: "uld-hma", category: "컨테이너", code: "Horse Stall (HMA)", iconKey: "hma", maxCapacity: "6,804 kg (945 kg)", dimInch: "96 x 125 x 94.5", dimCm: "244 x 318 x 240", utility: "Horses", aircraft: "B747F (Main Deck Only)\nB777F (Center Loading Only)" },
  { id: "uld-hml", category: "컨테이너", code: "Horse Stall (HML)", iconKey: "hml", maxCapacity: "4,380 kg (1,071 kg)", dimInch: "96 x 125 x 96", dimCm: "244 x 318 x 244", utility: "Horses", aircraft: "B747F\nB777F (1 POS)" },
  { id: "uld-akh", category: "컨테이너", code: "LD3 - 45 (AKH)", iconKey: "akh", maxCapacity: "1,134 kg (73 kg)", dimInch: "60.4 x 61.5 x 45", dimCm: "153 x 156 x 114", utility: "General Cargo", aircraft: "A321\nB747 B747F B777 B777F B787-9\nA380 A330 A300 (Lower deck Only)" },

  // 팔레트 (5종)
  { id: "uld-pap", category: "팔레트", code: "88Inch Pallet (PAP, PAG)", iconKey: "pap", maxCapacity: "6,033 kg (122 kg)", dimInch: "88 x 125", dimCm: "224 x 318", utility: "General Cargo", aircraft: "B747 / B747F / B747-Combi\nB777 / B777F / B787-9 / A380\nA330 / A300" },
  { id: "uld-pmc", category: "팔레트", code: "96Inch Pallet (PMC)", iconKey: "pmc", maxCapacity: "6,804 kg (130 kg)", dimInch: "96 x 125", dimCm: "244 x 318", utility: "General Cargo", aircraft: "B747 / B747F / B747-Combi\nB777 / B777F / B787-9 / A380\nA330 / A300" },
  { id: "uld-pla", category: "팔레트", code: "Half Pallet (PLB, PLA)", iconKey: "pla", maxCapacity: "PLB 3,175 kg (90 kg)\nPLA 3,175 kg (91 kg)", dimInch: "60.4 x 125", dimCm: "153 x 318", utility: "General Cargo", aircraft: "B747 / B747F / B747-Combi\nB777 / B777F / B787-9 / A380\nA330 / A300\n(Lower Deck Only)" },
  { id: "uld-pza", category: "팔레트", code: "16FT Pallet (PZA, PRA)", iconKey: "pza", maxCapacity: "PZA 11,340 kg (387 kg)\nPRA 11,340 kg (415 kg)", dimInch: "96 x 196", dimCm: "244 x 498", utility: "General, Long & Heavy Cargo", aircraft: "B747F B747-Combi\nB777F\n(Main Deck Only)" },
  { id: "uld-pge", category: "팔레트", code: "20FT PALLET (PGE, PGF)", iconKey: "pge", maxCapacity: "13,608 kg (555 kg)", dimInch: "96 x 238.5", dimCm: "244 x 606", utility: "General, Long & Heavy Cargo", aircraft: "B747F B747-Combi\nB777F\n(Main Deck Only)" },

  // 온도조절 컨테이너 (3종)
  { id: "uld-cool-rknt", category: "온도조절 컨테이너", code: "RKN (T *)", iconKey: "rkn", maxCapacity: "1,588 kg (Tare 278 kg / Pivot 755 kg)", dimInch: "61.5 x 60.4 x 64", dimCm: "102.4 cuft", utility: "-20 ~ 20 ℃ (Dry Ice with fan, D-cell 8 or 16개)", aircraft: "Dry Ice 160 kg" },
  { id: "uld-cool-rknnt", category: "온도조절 컨테이너", code: "RKN (NT *)", iconKey: "rkn", maxCapacity: "1,588 kg (Tare 260 kg / Pivot 755 kg)", dimInch: "61.5 x 60.4 x 64", dimCm: "102.4 cuft", utility: "냉장 / 냉동 유지 (Dry Ice 충전 only)", aircraft: "Dry Ice 160 kg" },
  { id: "uld-cool-rapnt", category: "온도조절 컨테이너", code: "RAP (NT)", iconKey: "rap", maxCapacity: "6,033 kg (Tare 485 kg / Pivot 1,650 kg)", dimInch: "88 x 125 x 64", dimCm: "300.2 cuft", utility: "냉장 / 냉동 유지 (Dry Ice 충전 only)", aircraft: "Dry Ice 320 kg (160kg each)" }
];

export const DEFAULT_LOADABILITY_AIRCRAFT = [
  { name: "Boeing 747-8F / 747-400F (Main Deck - Side/Nose)", maxL: 600, maxW: 240, maxH: 295, note: "20ft/16ft 팔레트 및 Nose Door 장척물 가능 (문 높이 304cm / Nose 폭 248cm)" },
  { name: "Boeing 777F (Main Deck)", maxL: 580, maxW: 240, maxH: 295, note: "Side Cargo Door 372 x 305 cm (장척물 회전 반입 확인 필요)" },
  { name: "Widebody Lower Deck (B747F/B777F/B77W/A359)", maxL: 310, maxW: 238, maxH: 160, note: "Lower Deck 최대 높이 약 160cm (도어 269 x 167 cm 기준)" },
  { name: "B767-300F (Main Deck)", maxL: 310, maxW: 220, maxH: 240, note: "Main Deck PAG/PMC 기준 높이 최대 240cm" },
  { name: "Narrowbody Lower Deck (B737F / A321)", maxL: 210, maxW: 145, maxH: 110, note: "소형기/벌크 홀드 기준" }
];

export const DEFAULT_VINYL_CRITERIA = {
  "CV.C8 ( Cargolux Airlines )": {
    "일반": {
      "MAIN DECK": { BASE: ["5 * 6", 1], COVER: ["7 * 7.5", 2] },
      "LOWER DECK": { BASE: ["5 * 6", 1], COVER: ["6 * 6", 2] },
      "20FT.16FT": { BASE: ["5 * 6", 2], COVER: ["7 * 7.5", 4] },
      "PLA.PYB": { BASE: ["5 * 6", 1], COVER: ["6 * 6", 2] },
      "LD3": { BASE: ["2.3 * 3.1", 1], COVER: ["2 * 1.5", 2] }
    },
    "우기": {
      "MAIN DECK": { BASE: ["5 * 6", 1], COVER: ["7 * 7.5", 3] },
      "LOWER DECK": { BASE: ["5 * 6", 1], COVER: ["6 * 6", 3] },
      "20FT.16FT": { BASE: ["5 * 6", 2], COVER: ["7 * 7.5", 6] },
      "PLA.PYB": { BASE: ["5 * 6", 1], COVER: ["6 * 6", 3] },
      "LD3": { BASE: ["2.3 * 3.1", 1], COVER: ["2 * 1.5", 3] }
    }
  },
  "K4 ( Kalitta Air )": {
    "일반": {
      "MAIN DECK": { BASE: ["6 * 6", 1], COVER: ["7 * 7.5", 1] },
      "LOWER DECK": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 1] },
      "20FT.16FT": { BASE: ["6 * 6", 2], COVER: ["7 * 7.5", 2] },
      "LD3": { BASE: ["2.3 * 3.1", 1], COVER: ["2 * 1.5", 1] }
    },
    "우기": {
      "MAIN DECK": { BASE: ["6 * 6", 1], COVER: ["7 * 7.5", 2] },
      "LOWER DECK": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 2] },
      "20FT.16FT": { BASE: ["6 * 6", 2], COVER: ["7 * 7.5", 4] },
      "LD3": { BASE: ["2.3 * 3.1", 1], COVER: ["2 * 1.5", 2] }
    }
  },
  "TK ( Turkish Airlines )": {
    "일반": {
      "MAIN DECK": { BASE: ["6 * 6", 1], COVER: ["7 * 7.5", 1] },
      "LOWER DECK": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 1] },
      "20FT.16FT": { BASE: ["6 * 6", 2], COVER: ["7 * 7.5", 2] },
      "PLA.PYB": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 1] },
      "LD3": { BASE: ["2.3 * 3.1", 0], COVER: ["2 * 1.5", 1] }
    },
    "우기": {
      "MAIN DECK": { BASE: ["6 * 6", 2], COVER: ["7 * 7.5", 2] },
      "LOWER DECK": { BASE: ["6 * 6", 2], COVER: ["6 * 6", 2] },
      "20FT.16FT": { BASE: ["6 * 6", 4], COVER: ["7 * 7.5", 4] },
      "PLA.PYB": { BASE: ["6 * 6", 2], COVER: ["6 * 6", 2] },
      "LD3": { BASE: ["2.3 * 3.1", 0], COVER: ["2 * 1.5", 2] }
    }
  },
  "MU ( China Eastern Airlines )": {
    "일반": {
      "LOWER DECK": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 2] },
      "PLA": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 2] },
      "LD3": { BASE: ["2.3 * 3.1", 1], COVER: ["2 * 1.5", 1] }
    },
    "우기": {
      "LOWER DECK": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 2] },
      "PLA": { BASE: ["6 * 6", 1], COVER: ["6 * 6", 2] },
      "LD3": { BASE: ["2.3 * 3.1", 1], COVER: ["2 * 1.5", 1] }
    }
  },
  "HH ( Qanot Sharq )": {
    "일반": {
      "LOWER DECK": { BASE: ["6 * 6", 2], COVER: ["6 * 6", 2] },
      "PLA": { BASE: ["6 * 6", 2], COVER: ["6 * 6", 2] },
      "LD3": { BASE: ["2.3 * 3.1", 0], COVER: ["2 * 1.5", 1] }
    },
    "우기": {
      "LOWER DECK": { BASE: ["6 * 6", 2], COVER: ["6 * 6", 3] },
      "PLA": { BASE: ["6 * 6", 2], COVER: ["6 * 6", 3] },
      "LD3": { BASE: ["2.3 * 3.1", 1], COVER: ["2 * 1.5", 1] }
    }
  },
  "NX ( Air Macau )": {
    "일반": {
      "AKH. PKC": { BASE: ["2.3 * 3.1", 1], COVER: ["2.5 * 1.6", 1] }
    },
    "우기": {
      "AKH. PKC": { BASE: ["2.3 * 3.1", 1], COVER: ["2.5 * 1.6", 1] }
    }
  }
};

export const DEFAULT_LINKS = [
  { id: "lnk-airpulse", title: "AirPulse 인천공항 출도착 DB", url: "https://realredox.github.io/airpulse-db/", desc: "실시간 스케줄 원본 포털" },
  { id: "lnk-ke-cargo", title: "대한항공 카고 포털", url: "https://cargo.koreanair.com", desc: "기종/ULD 참고 포털" }
];
```

---

### 4. `js/modules/aircraft.js` (전체 코드 — 항공기 특성 3탭 + ULD 3탭 + 탑재 가능성)

```javascript
import { fetchCollection, saveDocument, deleteDocument, isAdminUser } from "../firebase-service.js";
import { DEFAULT_AIRCRAFT_SPECS, DEFAULT_ULD_SPECS, DEFAULT_LOADABILITY_AIRCRAFT } from "../data-defaults.js";
import { openModal, closeModal, refreshCurrentRoute } from "../router.js";

function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// =========================================================================
// 1. 화물기 상세 제원 & 배치 데이터 (B747-8F / B747-400ERF / B777F)
// =========================================================================
const FREIGHTER_DATA = {
  "b747-8f": {
    title: "B747-8F",
    img: "images/aircraft/b747-8f.png",
    hasNose: true,
    specsLeft: [
      ["전장", "76.3 m"],
      ["전폭", "68.5 m"],
      ["전고", "19.41 m"],
      ["최대 항속거리", "8,130 km"],
      ["순항속도", "1,030 (km/h)"]
    ],
    specsRight: [
      ["최대 화물탑재량", "130 t"],
      ["최대 화물 탑재용적", "27,542 cuft"],
      ["최대탑재 PALLET수 (Main Deck)", "34 ea"],
      ["최대탑재 LD3수 (Lower Deck)", "40 ea"]
    ],
    mainDeck: {
      nose: ["A1", "A2"],
      singleB: "B1",
      pairs: [
        ["CR", "CL"], ["DR", "DL"], ["ER", "EL"], ["FR", "FL"],
        ["GR", "GL"], ["HR", "HL"], ["JR", "JL"], ["KR", "KL"],
        ["LR", "LL"], ["MR", "ML"], ["PR", "PL"], ["RR", "RL"],
        ["SR", "SL"], ["TR", "TL"], ["UR", "UL"]
      ],
      tail: "X",
      summary: [
        { head: "NCD", val1: "7 Pallets", val2: "POS A ~ D" },
        { head: "SCD", val1: "27 Pallets", val2: "POS E ~ X" },
        { head: "TTL", val1: "34 Pallets", val2: "" }
      ]
    },
    lowerDeck: {
      fwdTop: ["11R", "12R", "13R", "21R", "22R", "23R", "24R", "25R", "26R", "27R", "28R"],
      fwdBot: ["11L", "12L", "13L", "21L", "22L", "23L", "24L", "25L", "26L", "27L", "28L"],
      aftTop: ["31R", "32R", "33R", "34R", "41R", "42R", "43R", "44R", "45R"],
      aftBot: ["31L", "32L", "33L", "34L", "41L", "42L", "43L", "44L", "45L"],
      fwdPal: ["11", "12", "21", "22", "23", "24", "25"],
      aftPal: ["31", "32", "33", "41", "42"],
      palCodeLabel: "SIZE CODES\nA, M & N",
      summary: [
        ["Pallet", "7 Pallets", "5 Pallets", "12 Pallets"],
        ["Container (LD3)", "22 Containers", "18 Containers", "40 Containers"]
      ]
    },
    contours: [
      { key: "A1", title: "A1", desc: "A1, 1 Position", dims: { w: "125 IN.", h: "96 IN.", side: "35 IN.", top: "48 IN.", sub: "POSITION A1\nSIZE CODE M VOLUME = 540 FT³" }, shape: "noseA1" },
      { key: "A2", title: "A2", desc: "A2, 1 Position", dims: { w: "125 IN.", h: "96 IN.", side: "29 IN.", top: "15.5 IN.", sub: "POSITION A2\nSIZE CODE M VOLUME = 607 FT³" }, shape: "noseA2" },
      { key: "NCD", title: "NCD", desc: "B1 ~ DL/DR, 5 Positions", dims: { w: "125.0 IN.", d: "96.0 IN.", h: "96.0 IN." }, shape: "boxNcd" },
      { key: "SCD", title: "SCD", desc: "EL/ER ~ X, 27 Positions", dims: { w: "125.0 IN.", d: "96.0 IN.", h: "118.0 IN.", side: "96.0 IN.", top: "30.5 IN." }, shape: "boxScd" }
    ]
  },
  "b747-400erf": {
    title: "B747-400ERF",
    img: "images/aircraft/b747-400erf.png",
    hasNose: true,
    specsLeft: [
      ["전장", "70.66 m"],
      ["전폭", "64.44 m"],
      ["전고", "19.41 m"],
      ["최대 항속거리", "8,415 km"],
      ["순항속도", "916 (km/h)"]
    ],
    specsRight: [
      ["최대 화물탑재량", "117.55 t"],
      ["최대 화물 탑재용적", "24,923 cuft"],
      ["최대탑재 PALLET수 (Main Deck)", "30 ea"],
      ["최대탑재 LD3수 (Lower Deck)", "32 ea"]
    ],
    mainDeck: {
      nose: ["1A(A1)", "2A(A2)"],
      singleB: "2B(B1)",
      pairs: [
        ["3(CR)", "16(CL)"], ["4(DR)", "17(DL)"], ["5(ER)", "18(EL)"], ["6(FR)", "19(FL)"],
        ["7(GR)", "20(GL)"], ["8(HR)", "21(HL)"], ["9(JR)", "22(JL)"], ["10(KR)", "23(KL)"],
        ["11(LR)", "24(LL)"], ["12(MR)", "25(ML)"], ["13(PR)", "26(PL)"], ["14(RR)", "27(RL)"],
        ["15(SR)", "28(SL)"]
      ],
      tail: "29(T)",
      summary: [
        { head: "NCD", val1: "7 Pallets", val2: "POS A ~ D" },
        { head: "SCD", val1: "23 Pallets", val2: "POS E ~ T" },
        { head: "TTL", val1: "30 Pallets", val2: "" }
      ]
    },
    lowerDeck: {
      fwdTop: ["11R", "12R", "13R", "21R", "22R", "23R", "24R", "25R"],
      fwdBot: ["11L", "12L", "13L", "21L", "22L", "23L", "24L", "25L"],
      aftTop: ["31R", "32R", "33R", "41R", "42R", "43R", "44R", "45R"],
      aftBot: ["31L", "32L", "33L", "41L", "42L", "43L", "44L", "45L"],
      fwdPal: ["11P", "12P", "21P", "22P", "23P"],
      aftPal: ["31P", "32P", "41P", "42P"],
      palCodeLabel: "SIZE CODES\nA, M & N",
      summary: [
        ["Pallet", "5 Pallets", "4 Pallets + 2 Containers", "9 Pallets + 2 Containers"],
        ["Container (LD3)", "16 Containers", "16 Containers", "32 Containers"]
      ]
    },
    contours: [
      { key: "A1", title: "A1", desc: "A1, 1 Position", dims: { w: "125 IN.", h: "96 IN.", side: "35 IN.", top: "48 IN.", sub: "POSITION 1A (A1)\nSIZE CODE A = 495 FT³ / M = 540 FT³" }, shape: "noseA1" },
      { key: "A2", title: "A2", desc: "A2, 1 Position", dims: { w: "125 IN.", h: "96 IN.", side: "29 IN.", top: "15.5 IN.", sub: "POSITION 2A (A2)\nSIZE CODE A = 556 FT³ / M = 607 FT³" }, shape: "noseA2" },
      { key: "NCD", title: "NCD", desc: "B1 ~ DL/DR, 5 Positions", dims: { w: "125.0 IN.", d: "96.0 IN.", h: "96.0 IN." }, shape: "boxNcd" },
      { key: "SCD", title: "SCD", desc: "EL/ER ~ T, 23 Positions", dims: { w: "125.0 IN.", d: "96.0 IN.", h: "118.0 IN.", side: "96.0 IN.", top: "30.5 IN." }, shape: "boxScd" }
    ]
  },
  "b777f": {
    title: "B777F",
    img: "images/aircraft/b777f.png",
    hasNose: false,
    specsLeft: [
      ["전장", "62.94 m"],
      ["전폭", "64.8 m"],
      ["전고", "18.63 m"],
      ["최대 항속거리", "8,640 km"],
      ["순항속도", "1,028 (km/h)"]
    ],
    specsRight: [
      ["최대 화물탑재량", "103 t"],
      ["최대 화물 탑재용적", "21,822 cuft"],
      ["최대탑재 PALLET수 (Main Deck)", "27 ea"],
      ["최대탑재 LD3수 (Lower Deck)", "32 ea"]
    ],
    mainDeck: {
      nose: [],
      singleB: "",
      pairs: [
        ["AR", "AL"], ["BR", "BL"], ["CR", "CL"], ["DR", "DL"],
        ["ER", "EL"], ["FR", "FL"], ["GR", "GL"], ["HR", "HL"],
        ["JR", "JL"], ["KR", "KL"], ["LR", "LL"], ["MR", "ML"], ["PR", "PL"]
      ],
      tail: "R",
      summary: [
        { head: "SCB", val1: "4 Pallets", val2: "POS : AL/AR\nPL/PR" },
        { head: "SCA", val1: "22 Pallets", val2: "POS : B ~ M" },
        { head: "NCD", val1: "1 Pallet", val2: "R" },
        { head: "TTL", val1: "27 Pallets", val2: "" }
      ]
    },
    lowerDeck: {
      fwdTop: ["11R", "12R", "13R", "14R", "21R", "22R", "23R", "24R", "25R"],
      fwdBot: ["11L", "12L", "13L", "14L", "21L", "22L", "23L", "24L", "25L"],
      aftTop: ["31R", "32R", "33R", "41R", "42R", "43R", "44R"],
      aftBot: ["31L", "32L", "33L", "41L", "42L", "43L", "44L"],
      fwdPal: ["11P", "12P", "13P", "21P", "22P", "23P"],
      aftPal: ["31P", "32P", "41P", "42P"],
      palCodeLabel: "SIZE CODES\nA, M, N &\nQ Longitudinal",
      summary: [
        ["Pallet", "6 Pallets", "4 Pallets", "10 Pallets"],
        ["Container (LD3)", "18 Containers", "14 Containers", "32 Containers"]
      ]
    },
    contours: [
      { key: "SCA", title: "SCA", desc: "BL/BR ~ ML/MR, 22 Positions", dims: { w: "96.0 IN.", h: "118.0 IN.", side: "75.6 IN.", top: "48.2 IN." }, shape: "frontSca" },
      { key: "SCB", title: "SCB", desc: "AL/AR/PL/PR, 4 Positions", dims: { w: "96.0 IN.", h: "116.0 IN.", side: "51.1 IN.", top: "41.6 IN." }, shape: "frontScb" },
      { key: "NCR", title: "NCR", desc: "R, 1 Position", dims: { w: "125.0 IN.", h: "96.0 IN.", side: "94.4 IN.", top: "120.4 IN." }, shape: "frontNcr" }
    ]
  }
};

// =========================================================================
// 2. 여객기 9종 데이터
// =========================================================================
const PAX_DATA = {
  "747-8i": {
    title: "747-8i",
    fwdCount: 11, aftCount: 8,
    fwdPal: ["11", "12", "21", "22", "23", "24", "25"],
    aftPal: ["31", "32", "33", "41", "42"],
    rows: [
      ["Pallet", "7 Pallets", "5 Pallets", "12 Pallets"],
      ["Container(LD3)", "22 Containers", "16 Containers", "38 Containers"]
    ]
  },
  "777-200": {
    title: "777-200",
    fwdCount: 9, aftCount: 5, crewBunkAft: true, aftAltCount: 7,
    fwdPal: ["11P", "12P", "13P", "21P", "22P", "23P"],
    aftPal: [],
    rows: [
      ["Pallet", "6 Pallets", "N/A", "6 Pallets"],
      ["Container(LD3)", "18 Containers", "10 Containers\n(14 without Crew Bunk)", "28 Containers\n(32 without Crew Bunk)"]
    ]
  },
  "777-300": {
    title: "777-300",
    fwdCount: 12, aftCount: 10,
    fwdPal: ["11P", "12P", "13P", "21P", "22P", "23P", "24P", "25P"],
    aftPal: [],
    rows: [
      ["Pallet", "8 Pallets", "N/A", "8 Pallets"],
      ["Container(LD3)", "24 Containers", "20 Containers", "44 Containers"]
    ]
  },
  "787-9": {
    title: "787-9",
    fwdCount: 10, aftCount: 8,
    fwdPal: ["11P", "12P", "13P", "21P", "22P", "23P"],
    aftPal: ["31P", "32P", "33P", "41P", "42P"],
    rows: [
      ["Pallet", "6 Pallets", "5 Pallets", "11 Pallets"],
      ["Container(LD3)", "20 Containers", "16 Containers", "36 Containers"]
    ]
  },
  "787-10": {
    title: "787-10",
    fwdCount: 11, aftCount: 9,
    fwdLabels: ["11", "12/ALT", "13/ALT", "14", "15", "21", "22", "23", "24", "25", "26"],
    aftLabels: ["31", "32", "33", "34", "41", "42", "43", "44", "45"],
    fwdPal: ["11P", "12P", "13P", "21P", "22P", "23P", "24P"],
    aftPal: ["31P", "32P", "33P", "41P", "42P", "43P"],
    rows: [
      ["Pallet", "7 Pallets", "6 Pallets", "13 Pallets"],
      ["Container(LD3)", "22 Containers", "18 Containers", "40 Containers"]
    ]
  },
  "a380": {
    title: "A380",
    fwdCount: 11, aftCount: 6, crewRestAft: true,
    fwdPal: ["11P", "12P", "13P", "21P", "22P", "23P", "24P"],
    aftPal: ["41P", "42P", "43P"],
    rows: [
      ["Pallet", "7 Pallets", "3 Pallets", "10 Pallets"],
      ["Container(LD3)", "22 Containers", "12 Containers", "34 Containers"]
    ]
  },
  "a350-900": {
    title: "A350-900",
    fwdCount: 10, aftCount: 8,
    fwdPal: ["11P", "12P", "13P", "21P", "22P", "23P"],
    aftPal: ["31P", "32P", "33P", "41P", "42P"],
    rows: [
      ["Pallet", "6 Pallets", "5 Pallets", "11 Pallets"],
      ["Container(LD3)", "20 Containers", "16 Containers", "36 Containers"]
    ]
  },
  "a330-300": {
    title: "A330-300",
    fwdCount: 9, aftCount: 7,
    fwdPal: ["11P", "12P", "21P", "22P", "23P", "24P"],
    aftPal: ["31P", "32P", "33P", "41P", "42P"],
    rows: [
      ["Pallet", "6 Pallets", "5 Pallets", "11 Pallets"],
      ["Container(LD3)", "18 Containers", "14 Containers", "32 Containers"]
    ]
  },
  "a321": {
    title: "A321-NEO/CEO",
    narrowBody: true,
    fwdSingle: ["11", "12", "21", "22", "23"],
    aftSingle: ["31", "32", "33", "41", "42"],
    rows: [
      ["Pallet", "N/A", "N/A", "N/A"],
      ["Container(LD3-45)", "5 Containers\n(4 with ACT*)", "5 Containers\n(4 with ACT*)", "10 Containers\n(8 with ACT*)"]
    ],
    footnote: "(*) ACT : Additional Center Fuel Tank"
  }
};

// =========================================================================
// 3. 내장 SVG 도면 & 썸네일 렌더러 (이미지 파일 없을 때 깨짐 없이 즉시 렌더링)
// =========================================================================
function svgFreighterThumb(model) {
  const isQuad = model.includes("747");
  return `
    <svg viewBox="0 0 360 115" class="ac-svg-thumb">
      <rect width="360" height="115" fill="#F8FAFC" rx="6"/>
      <!-- 꼬리 날개 -->
      <polygon points="34,70 18,22 46,22 68,66" fill="#0082BA"/>
      <circle cx="38" cy="43" r="9" fill="#fff" opacity="0.9"/>
      <!-- 동체 -->
      <path d="M50,62 Q40,74 68,78 L302,78 Q342,76 346,66 Q342,56 306,54 L268,54 ${isQuad ? "Q254,36 226,38 L108,42" : "L86,54"} L50,62 Z" fill="#0095D9" stroke="#00256C" stroke-width="1.5"/>
      <path d="M62,72 L338,72 Q332,78 302,78 L68,78 Z" fill="#E2E8F0"/>
      <!-- 조종석 창 -->
      <path d="M312,56 L326,57 L328,61 L312,61 Z" fill="#0F172A"/>
      <!-- 주 날개 & 엔진 -->
      <polygon points="150,72 215,72 195,90 135,90" fill="#94A3B8" stroke="#475569" stroke-width="1"/>
      <ellipse cx="182" cy="88" rx="14" ry="5.5" fill="#00256C"/>
      ${isQuad ? `<ellipse cx="152" cy="91" rx="12" ry="5" fill="#00256C"/>` : ""}
      <text x="220" y="68" font-size="14" font-weight="800" fill="#00256C" letter-spacing="1">${esc(model)}</text>
    </svg>
  `;
}

function svgCargoCompartments(d) {
  const is747 = d.hasNose;
  return `
    <svg viewBox="0 0 760 220" class="ac-svg-diagram">
      <!-- 동체 외곽 -->
      <path d="M60,145 Q42,135 55,118 ${is747 ? "Q85,84 140,80 L195,80 Q222,82 242,102" : "Q78,94 125,94"} L590,94 L665,24 L695,24 L658,96 Q692,102 708,116 L660,136 L615,152 L90,152 Q68,152 60,145 Z" fill="#fff" stroke="#334155" stroke-width="1.4"/>
      ${is747 ? `<rect x="122" y="88" width="44" height="14" fill="none" stroke="#475569" stroke-width="1"/>` : ""}
      <!-- MAIN DECK CARGO HOLD -->
      <rect x="85" y="108" width="485" height="22" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.2"/>
      <text x="328" y="123" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">MAIN DECK CARGO HOLD</text>
      <!-- FWD CARGO HOLD -->
      <rect x="135" y="134" width="165" height="14" fill="#F1F5F9" stroke="#1E293B" stroke-width="1.1"/>
      <line x1="215" y1="141" x2="215" y2="185" stroke="#1E293B" stroke-width="1"/>
      <circle cx="215" cy="141" r="2.2" fill="#1E293B"/>
      <text x="215" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">FORWARD CARGO HOLD</text>
      <!-- AFT CARGO HOLD -->
      <rect x="380" y="134" width="140" height="14" fill="#F1F5F9" stroke="#1E293B" stroke-width="1.1"/>
      <line x1="450" y1="141" x2="450" y2="56" stroke="#1E293B" stroke-width="1"/>
      <circle cx="450" cy="141" r="2.2" fill="#1E293B"/>
      <text x="450" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">AFT CARGO HOLD</text>
      <!-- BULK CARGO HOLD -->
      <polygon points="526,134 570,134 558,148 526,148" fill="#E2E8F0" stroke="#1E293B" stroke-width="1.1"/>
      <line x1="546" y1="141" x2="546" y2="56" stroke="#1E293B" stroke-width="1"/>
      <circle cx="546" cy="141" r="2.2" fill="#1E293B"/>
      <text x="546" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">BULK CARGO HOLD</text>
    </svg>
  `;
}

function svgMainDeck(d) {
  const md = d.mainDeck;
  const startX = md.nose.length ? 156 : 75;
  const cellW = md.nose.length ? (560 - startX) / md.pairs.length : 460 / md.pairs.length;

  let cells = "";
  if (md.nose.length) {
    cells += `
      <rect x="52" y="44" width="32" height="32" fill="#fff" stroke="#334155"/>
      <text x="68" y="64" text-anchor="middle" font-size="9.5" font-weight="700">${esc(md.nose[0])}</text>
      <rect x="86" y="44" width="32" height="32" fill="#fff" stroke="#334155"/>
      <text x="102" y="64" text-anchor="middle" font-size="9.5" font-weight="700">${esc(md.nose[1])}</text>
      <rect x="120" y="34" width="32" height="44" fill="#fff" stroke="#334155"/>
      <text x="136" y="60" text-anchor="middle" font-size="9.5" font-weight="700">${esc(md.singleB)}</text>
    `;
  }

  md.pairs.forEach(([topLbl, botLbl], idx) => {
    const x = startX + idx * cellW;
    const w = cellW - 2;
    cells += `
      <rect x="${x}" y="28" width="${w}" height="28" fill="#fff" stroke="#334155"/>
      <text x="${x + w / 2}" y="46" text-anchor="middle" font-size="8.5" font-weight="700">${esc(topLbl)}</text>
      <rect x="${x}" y="60" width="${w}" height="28" fill="#fff" stroke="#334155"/>
      <text x="${x + w / 2}" y="78" text-anchor="middle" font-size="8.5" font-weight="700">${esc(botLbl)}</text>
    `;
  });

  const tailX = startX + md.pairs.length * cellW + 4;
  cells += `
    <rect x="${tailX}" y="40" width="30" height="34" fill="#fff" stroke="#334155"/>
    <text x="${tailX + 15}" y="61" text-anchor="middle" font-size="10" font-weight="700">${esc(md.tail)}</text>
  `;

  return `
    <svg viewBox="0 0 680 116" class="ac-svg-diagram">
      <path d="M22,58 Q36,20 120,20 L585,20 Q645,22 658,58 Q645,94 585,96 L120,96 Q36,96 22,58 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.6"/>
      ${cells}
    </svg>
    <table class="ac-spec-summary">
      <tr>${md.summary.map((s) => `<th>${esc(s.head)}</th>`).join("")}</tr>
      <tr>${md.summary.map((s) => `<td><strong>${esc(s.val1)}</strong>${s.val2 ? `<br/><span>${esc(s.val2).replace(/\n/g, "<br/>")}</span>` : ""}</td>`).join("")}</tr>
    </table>
  `;
}

function svgLowerDeck(cfg, isPax = false) {
  if (cfg.narrowBody) {
    // A321-NEO/CEO 전용
    const drawSingle = (arr, x0, y0, actIdx = -1) => arr.map((lbl, i) => {
      const x = x0 + i * 28;
      const isAct = i === actIdx;
      return `
        <rect x="${x}" y="${y0}" width="26" height="24" fill="${isAct ? "#E2E8F0" : "#fff"}" stroke="#334155"/>
        ${isAct ? `<line x1="${x}" y1="${y0 + 24}" x2="${x + 26}" y2="${y0}" stroke="#475569"/>` : `<text x="${x + 13}" y="${y0 + 16}" text-anchor="middle" font-size="9" font-weight="700">${esc(lbl)}</text>`}
      `;
    }).join("");

    return `
      <svg viewBox="0 0 660 155" class="ac-svg-diagram">
        <path d="M40,42 Q65,20 150,20 L480,20 L585,36 L585,48 L480,62 L150,62 Q65,62 40,42 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.3"/>
        ${drawSingle(cfg.fwdSingle, 145, 29, 4)}
        ${drawSingle(cfg.aftSingle, 330, 29, 0)}
        <text x="336" y="71" font-size="8.5" font-weight="700">ACT</text>

        <path d="M40,108 Q65,86 150,86 L480,86 L585,102 L585,114 L480,128 L150,128 Q65,128 40,108 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.3"/>
        ${drawSingle(cfg.fwdSingle, 145, 95)}
        ${drawSingle(cfg.aftSingle, 330, 95)}
      </svg>
    `;
  }

  // Widebody (화물기 Lower Deck 또는 여객기)
  const fwdTop = cfg.fwdTop || (cfg.fwdLabels || Array.from({ length: cfg.fwdCount || 8 }, (_, i) => `${i + 1}R`));
  const fwdBot = cfg.fwdBot || (cfg.fwdLabels || Array.from({ length: cfg.fwdCount || 8 }, (_, i) => `${i + 1}L`));
  const aftTop = cfg.aftTop || (cfg.aftLabels || Array.from({ length: cfg.aftCount || 6 }, (_, i) => `${i + 1}R`));
  const aftBot = cfg.aftBot || (cfg.aftLabels || Array.from({ length: cfg.aftCount || 6 }, (_, i) => `${i + 1}L`));

  const drawGrid2 = (topArr, botArr, x0, totalW, y0) => {
    const cw = totalW / Math.max(topArr.length, 1);
    return topArr.map((t, i) => {
      const b = botArr[i] || "";
      const x = x0 + i * cw;
      return `
        <rect x="${x}" y="${y0}" width="${cw}" height="21" fill="#fff" stroke="#334155" stroke-width="0.9"/>
        <text x="${x + cw / 2}" y="${y0 + 13.5}" text-anchor="middle" font-size="${cw < 20 ? 6.5 : 8}" font-weight="700">${esc(isPax && !cfg.fwdLabels ? "" : t)}</text>
        <rect x="${x}" y="${y0 + 21}" width="${cw}" height="21" fill="#fff" stroke="#334155" stroke-width="0.9"/>
        <text x="${x + cw / 2}" y="${y0 + 34.5}" text-anchor="middle" font-size="${cw < 20 ? 6.5 : 8}" font-weight="700">${esc(isPax && !cfg.fwdLabels ? "" : b)}</text>
      `;
    }).join("");
  };

  const drawPals = (arr, x0, totalW, y0) => {
    if (!arr || !arr.length) return `<text x="${x0 + totalW / 2}" y="${y0 + 22}" text-anchor="middle" font-size="10" fill="#94A3B8">N/A</text>`;
    const cw = totalW / arr.length;
    return arr.map((lbl, i) => {
      const x = x0 + i * cw;
      return `
        <rect x="${x}" y="${y0}" width="${cw - 2}" height="34" fill="#fff" stroke="#334155" stroke-width="1"/>
        <text x="${x + (cw - 2) / 2}" y="${y0 + 21}" text-anchor="middle" font-size="9" font-weight="700">${esc(lbl)}</text>
      `;
    }).join("");
  };

  const palLblLines = (cfg.palCodeLabel || "SIZE CODES\nA, M & N").split("\n");

  return `
    <svg viewBox="0 0 720 196" class="ac-svg-diagram">
      <!-- 상단: Container (LD3) -->
      <path d="M40,46 Q68,16 140,16 L595,16 Q655,20 672,46 Q655,72 595,76 L140,76 Q68,76 40,46 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.4"/>
      <text x="92" y="42" text-anchor="middle" font-size="8.5" font-weight="700">SIZE CODES</text>
      <text x="92" y="54" text-anchor="middle" font-size="8.5" font-weight="700">K, L &amp; P</text>
      ${drawGrid2(fwdTop, fwdBot, 145, 200, 25)}
      ${cfg.crewBunkAft ? `<rect x="392" y="25" width="32" height="42" fill="#E2E8F0" stroke="#334155"/><text x="408" y="44" text-anchor="middle" font-size="7" font-weight="700">CREW</text><text x="408" y="54" text-anchor="middle" font-size="7" font-weight="700">BUNK</text>` : ""}
      ${cfg.crewRestAft ? `<rect x="392" y="25" width="32" height="42" fill="#E2E8F0" stroke="#334155"/><text x="408" y="44" text-anchor="middle" font-size="7" font-weight="700">CREW</text><text x="408" y="54" text-anchor="middle" font-size="7" font-weight="700">REST</text>` : ""}
      ${drawGrid2(aftTop, aftBot, (cfg.crewBunkAft || cfg.crewRestAft) ? 430 : 410, 175, 25)}

      <text x="245" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">FORWARD CARGO HOLD</text>
      <text x="500" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">AFT CARGO HOLD</text>

      <!-- 하단: Pallet -->
      <path d="M40,144 Q68,114 140,114 L595,114 Q655,118 672,144 Q655,170 595,174 L140,174 Q68,174 40,144 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.4"/>
      ${palLblLines.map((ln, idx) => `<text x="92" y="${138 + idx * 11}" text-anchor="middle" font-size="8" font-weight="700">${esc(ln)}</text>`).join("")}
      ${drawPals(cfg.fwdPal, 145, 200, 127)}
      ${drawPals(cfg.aftPal, 410, 175, 127)}
    </svg>
  `;
}

function svgContourCard(c) {
  const shapes = {
    noseA1: `<polygon points="35,105 35,55 75,30 125,30 165,55 165,105" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.6"/>`,
    noseA2: `<polygon points="35,105 35,45 58,28 142,28 165,45 165,105" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.6"/>`,
    boxNcd: `<polygon points="45,105 45,45 125,45 125,105" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/><polygon points="45,45 80,22 160,22 125,45" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.4"/><polygon points="125,45 160,22 160,82 125,105" fill="#94A3B8" stroke="#0F172A" stroke-width="1.4"/>`,
    boxScd: `<polygon points="45,105 45,28 120,28 120,105" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/><polygon points="45,28 80,12 155,12 120,28" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.4"/><polygon points="120,28 155,12 155,88 120,105" fill="#94A3B8" stroke="#0F172A" stroke-width="1.4"/>`,
    frontSca: `<polygon points="48,105 48,22 104,22 152,55 152,105" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.6"/>`,
    frontScb: `<polygon points="48,105 48,24 98,24 152,70 152,105" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.6"/>`,
    frontNcr: `<polygon points="34,105 34,36 42,28 158,28 166,36 166,105" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.6"/>`
  };
  const d = c.dims || {};
  return `
    <div class="contour-card">
      <div class="contour-head">${esc(c.title)}</div>
      <svg viewBox="0 0 200 130" class="contour-svg">
        ${shapes[c.shape] || shapes.boxNcd}
        ${d.w ? `<text x="100" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F172A">${esc(d.w)}</text>` : ""}
        ${d.h ? `<text x="16" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#00256C">${esc(d.h)}</text>` : ""}
        ${d.side ? `<text x="180" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">${esc(d.side)}</text>` : ""}
        ${d.top ? `<text x="100" y="16" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0082BA">${esc(d.top)}</text>` : ""}
      </svg>
      <div class="contour-foot">${esc(c.desc)}</div>
    </div>
  `;
}

function svgUldThumb(iconKey, label) {
  const isPallet = ["pap", "pmc", "pla", "pza", "pge"].includes(iconKey);
  const isCool = ["rkn", "rap"].includes(iconKey);
  if (isPallet) {
    return `
      <svg viewBox="0 0 110 56" class="uld-svg-thumb">
        <polygon points="10,36 32,16 100,16 78,36" fill="#CBD5E1" stroke="#334155" stroke-width="1.4"/>
        <polygon points="10,36 78,36 78,42 10,42" fill="#94A3B8" stroke="#334155" stroke-width="1.2"/>
        <polygon points="78,36 100,16 100,22 78,42" fill="#64748B" stroke="#334155" stroke-width="1.2"/>
        <text x="55" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="#00256C">${esc(iconKey.toUpperCase())}</text>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 110 64" class="uld-svg-thumb">
      <polygon points="18,12 72,12 72,54 30,54 18,40" fill="${isCool ? "#E0F2FE" : "#E2E8F0"}" stroke="#334155" stroke-width="1.4"/>
      <polygon points="72,12 94,20 94,54 72,54" fill="${isCool ? "#BAE6FD" : "#CBD5E1"}" stroke="#334155" stroke-width="1.4"/>
      <text x="46" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#00256C">${esc((iconKey || label || "ULD").toUpperCase())}</text>
    </svg>
  `;
}

// =========================================================================
// 4. 화물기 / 여객기 / 온도환기 렌더링
// =========================================================================
function renderFreighterBody(d, idx) {
  return `
    <div class="ac-detail-sec-title">기본정보</div>
    <div class="ac-basic-grid">
      <div class="ac-photo-box">
        <img src="${esc(d.img)}" alt="${esc(d.title)}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
        <div style="display:none; width:100%;">${svgFreighterThumb(d.title)}</div>
      </div>
      <div class="ac-spec-table-wrap">
        <table class="ac-spec-tbl">
          ${d.specsLeft.map((l, i) => {
            const r = d.specsRight[i] || ["", ""];
            return `<tr>
              <th>${esc(l[0])}</th><td>${esc(l[1])}</td>
              <th>${esc(r[0])}</th><td>${esc(r[1])}</td>
            </tr>`;
          }).join("")}
        </table>
      </div>
    </div>

    <div style="margin:14px 0 12px;">
      <select class="ac-diagram-select" data-fidx="${idx}">
        <option value="comp">Cargo Compartments</option>
        <option value="main">Main Deck Configuration</option>
        <option value="lower">Lower Deck Configuration</option>
        <option value="contour">Contour Information</option>
      </select>
    </div>

    <div id="ac-fdiag-${idx}" class="ac-diagram-box">
      ${svgCargoCompartments(d)}
    </div>
  `;
}

function renderFreighterDiagram(d, mode) {
  if (mode === "comp") return svgCargoCompartments(d);
  if (mode === "main") return svgMainDeck(d);
  if (mode === "lower") {
    return `
      ${svgLowerDeck(d.lowerDeck, false)}
      <table class="ac-spec-summary">
        <tr><th>Type</th><th>Forward</th><th>Aft</th><th>TTL</th></tr>
        ${d.lowerDeck.summary.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
      </table>
    `;
  }
  return `
    <div class="contour-grid" style="grid-template-columns:repeat(${d.contours.length}, 1fr);">
      ${d.contours.map((c) => svgContourCard(c)).join("")}
    </div>
  `;
}

function renderPaxBody(p) {
  return `
    <div class="ac-diagram-box">
      ${svgLowerDeck(p, true)}
      <table class="ac-spec-summary">
        <tr><th>Type</th><th>Forward</th><th>Aft</th><th>TTL</th></tr>
        ${p.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c).replace(/\n/g, "<br/>")}</td>`).join("")}</tr>`).join("")}
      </table>
      ${p.footnote ? `<p style="margin:8px 0 0; font-size:12px; color:var(--text-sub);">${esc(p.footnote)}</p>` : ""}
    </div>
  `;
}

function renderTempVentSection() {
  const cargoRows = [
    ["B747-8F", "YES", "4 ~ 29"],
    ["B747-ERF", "YES", "4 ~ 29"],
    ["B777F", "YES", "4 ~ 27"]
  ];
  const paxRows = [
    { ac: "B747-8i", v: [{ val: "NO" }, { val: "YES", span: 2 }], t: [{ val: "NO" }, { val: "4~29", span: 2 }] },
    { ac: "B777-200/300", v: [{ val: "NO" }, { val: "NO" }, { val: "YES" }], t: [{ val: "NO" }, { val: "4~10 / 18~24", span: 2 }] },
    { ac: "B787-9/10", v: [{ val: "YES" }, { val: "NO" }, { val: "YES" }], t: [{ val: "4~27" }, { val: "NO" }, { val: "13~21" }] },
    { ac: "A380", v: [{ val: "YES" }, { val: "NO" }, { val: "YES" }], t: [{ val: "5~25" }, { val: "NO" }, { val: "5 ~ 25(*)" }] },
    { ac: "A330-300", v: [{ val: "YES (**)" }, { val: "NO" }, { val: "YES" }], t: [{ val: "5~25 (**)" }, { val: "NO" }, { val: "5 ~ 25(*)" }] },
    { ac: "A350-900", v: [{ val: "YES" }, { val: "NO" }, { val: "YES" }], t: [{ val: "5~25" }, { val: "NO" }, { val: "5 ~ 25(*)" }] },
    { ac: "A220-300", v: [{ val: "YES" }, { val: "NO", span: 2 }], t: [{ val: "15~25" }, { val: "NO", span: 2 }] },
    { ac: "B737", v: [{ val: "NO", span: 3 }], t: [{ val: "NO", span: 3 }] },
    { ac: "A321-NEO/CEO", v: [{ val: "NO", span: 3 }], t: [{ val: "NO", span: 3 }] }
  ];
  const animals = [
    ["Dog", 10, 27], ["Cat", 7, 24], ["Horse", 10, 19], ["Pig", 20, 26],
    ["Sheep", 5, 20], ["Baby chicks", 14, 23], ["Cow/Cattle", 12, 25], ["Goat", 0, 25],
    ["Bee/Butterfly", 5, 30], ["Live Tropical Fish", 20, 27], ["Worms", 2, 7],
    ["Clams", 20, 25], ["Frog", 20, 27]
  ];

  return `
    <div class="card">
      <div class="ac-detail-sec-title" style="font-size:16px;">기종별 온도 및 환기</div>
      <div class="ac-detail-sec-title" style="border-bottom-color:var(--border-light); color:var(--text-main);">Temperature and Ventilation system of aircraft</div>

      <p style="font-weight:700; margin:14px 0 8px;">[화물기]</p>
      <div class="table-wrap" style="margin-bottom:18px;">
        <table class="data-table ac-tv-table">
          <thead>
            <tr>
              <th rowspan="3" style="text-align:center;">A/C Type</th>
              <th colspan="4" style="text-align:center;">Ventilation</th>
              <th colspan="4" style="text-align:center;">Temperature Control Range (℃)</th>
            </tr>
            <tr>
              <th rowspan="2" style="text-align:center;">M/Deck</th>
              <th colspan="3" style="text-align:center;">Lower Deck COMPT</th>
              <th rowspan="2" style="text-align:center;">M/Deck</th>
              <th colspan="3" style="text-align:center;">Lower Deck COMPT</th>
            </tr>
            <tr>
              <th style="text-align:center;">FWD</th><th style="text-align:center;">AFT</th><th style="text-align:center;">Bulk</th>
              <th style="text-align:center;">FWD</th><th style="text-align:center;">AFT</th><th style="text-align:center;">Bulk</th>
            </tr>
          </thead>
          <tbody>
            ${cargoRows.map((r) => `
              <tr>
                <td style="text-align:center;"><strong>${esc(r[0])}</strong></td>
                <td colspan="4" style="text-align:center;">${esc(r[1])}</td>
                <td colspan="4" style="text-align:center;">${esc(r[2])}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <p style="font-weight:700; margin:14px 0 8px;">[여객기]</p>
      <div class="table-wrap" style="margin-bottom:10px;">
        <table class="data-table ac-tv-table">
          <thead>
            <tr>
              <th rowspan="2" style="text-align:center;">A/C Type</th>
              <th colspan="3" style="text-align:center;">Ventilation</th>
              <th colspan="3" style="text-align:center;">Temperature Control Range (℃)</th>
            </tr>
            <tr>
              <th style="text-align:center;">FWD</th><th style="text-align:center;">AFT</th><th style="text-align:center;">Bulk</th>
              <th style="text-align:center;">FWD</th><th style="text-align:center;">AFT</th><th style="text-align:center;">Bulk</th>
            </tr>
          </thead>
          <tbody>
            ${paxRows.map((r) => `
              <tr>
                <td style="text-align:center;"><strong>${esc(r.ac)}</strong></td>
                ${r.v.map((c) => `<td ${c.span ? `colspan="${c.span}"` : ""} style="text-align:center;">${esc(c.val)}</td>`).join("")}
                ${r.t.map((c) => `<td ${c.span ? `colspan="${c.span}"` : ""} style="text-align:center;">${esc(c.val)}</td>`).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <div style="font-size:12px; color:var(--text-sub); margin-bottom:20px; line-height:1.6;">
        (*) Note: The bulk cargo temperature control system cannot cool down the temperature.<br/>
        (**) Note : Ventilation and temperature control are not available on certain aircraft.
      </div>

      <div class="ac-detail-sec-title" style="font-size:16px;">생동물 수송 최적 온도</div>
      <p style="font-size:13px; font-weight:700; margin:6px 0 10px; color:var(--navy);">Temperature Range for Live animals</p>
      <div class="table-wrap">
        <table class="data-table ac-tv-table">
          <thead>
            <tr><th style="text-align:center;">Animal</th><th style="text-align:center;">Minimum ℃</th><th style="text-align:center;">Maximum ℃</th></tr>
          </thead>
          <tbody>
            ${animals.map((a) => `
              <tr>
                <td style="text-align:center;"><strong>${esc(a[0])}</strong></td>
                <td style="text-align:center;">${a[1]}</td>
                <td style="text-align:center;">${a[2]}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// =========================================================================
// 5. 기본 데이터 + Firestore 커스텀 데이터 안전 병합 헬퍼
// =========================================================================
function mergeDefaultsWithSaved(defaults, savedList) {
  const savedMap = new Map(savedList.map((x) => [x.id, x]));
  const merged = defaults.map((d) => savedMap.has(d.id) ? { ...d, ...savedMap.get(d.id) } : d);
  const defIds = new Set(defaults.map((d) => d.id));
  for (const s of savedList) {
    if (!defIds.has(s.id) && s.id !== "ac-b777-300er") merged.push(s);
  }
  return merged;
}

// =========================================================================
// 6. 메인 렌더
// =========================================================================
export async function render(container, params = {}) {
  const sub = params.sub || "specs";
  const specsFilter = params.specsFilter || "화물기";
  const uldFilter = params.uldFilter || "컨테이너";

  const [rawAc, rawUld] = await Promise.all([
    fetchCollection("aircraft_specs", DEFAULT_AIRCRAFT_SPECS),
    fetchCollection("uld_specs", DEFAULT_ULD_SPECS)
  ]);

  const aircraftSpecs = mergeDefaultsWithSaved(DEFAULT_AIRCRAFT_SPECS, rawAc);
  const uldSpecs = mergeDefaultsWithSaved(DEFAULT_ULD_SPECS, rawUld);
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
      ${specsFilter === "기종별 온도 및 환기" ? renderTempVentSection() : rows.map((a, idx) => {
        const fData = a.specKey && FREIGHTER_DATA[a.specKey];
        const pData = a.specKey && PAX_DATA[a.specKey];
        const innerHtml = fData
          ? renderFreighterBody(fData, idx)
          : pData
          ? renderPaxBody(pData)
          : `
            ${a.imageUrl ? `<div style="margin-bottom:10px;"><img src="${esc(a.imageUrl)}" alt="${esc(a.model)}" style="max-width:100%; border-radius:4px;" /></div>` : ""}
            <p style="margin-top:0;"><strong>제원 / 도어 / 홀드:</strong> ${esc(a.specs)}</p>
            <p style="margin-bottom:8px; white-space:pre-line;"><strong>조업 유의사항:</strong> ${esc(a.notes || "-")}</p>
          `;

        return `
          <div class="accordion-item">
            <button type="button" class="accordion-trigger" data-acc="${idx}">
              <span>${esc(a.model)}</span>
              <span class="acc-arrow">${idx === 0 ? "∧" : "∨"}</span>
            </button>
            <div class="accordion-body ${idx === 0 ? "" : "hidden"}" id="acc-body-${idx}">
              ${innerHtml}
              ${admin ? `
                <div style="display:flex; gap:6px; margin-top:12px; padding-top:8px; border-top:1px solid var(--border-light);">
                  <button type="button" class="btn btn-outline btn-sm btn-edit-ac" data-id="${esc(a.id)}">수정</button>
                  <button type="button" class="btn btn-danger btn-sm btn-del-ac" data-id="${esc(a.id)}">삭제</button>
                </div>` : ""}
            </div>
          </div>
        `;
      }).join("")}
    `;

    body.querySelectorAll("[data-stype]").forEach((b) => {
      b.onclick = () => render(container, { ...params, sub: "specs", specsFilter: b.dataset.stype });
    });
    body.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.onclick = () => {
        const panel = document.getElementById(`acc-body-${btn.dataset.acc}`);
        const hidden = panel.classList.toggle("hidden");
        const arrow = btn.querySelector(".acc-arrow");
        if (arrow) arrow.textContent = hidden ? "∨" : "∧";
      };
    });
    body.querySelectorAll(".ac-diagram-select").forEach((sel) => {
      sel.onchange = () => {
        const idx = Number(sel.dataset.fidx);
        const item = rows[idx];
        const fData = item && FREIGHTER_DATA[item.specKey];
        if (!fData) return;
        document.getElementById(`ac-fdiag-${idx}`).innerHTML = renderFreighterDiagram(fData, sel.value);
      };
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

    if (uldFilter === "온도조절 컨테이너") {
      const customCoolRows = rows.filter((u) => !["uld-cool-rknt", "uld-cool-rknnt", "uld-cool-rapnt"].includes(u.id));
      body.innerHTML = `
        <div class="sub-tabs" style="margin-bottom:14px;">
          ${cats.map((c) => `<button type="button" class="sub-tab ${uldFilter === c ? "active" : ""}" data-ucat="${c}">${c}</button>`).join("")}
        </div>
        <div class="card">
          <div class="ac-detail-sec-title" style="font-size:16px;">컨테이너 사양</div>
          <p style="font-size:13px; margin:8px 0 14px;">온도 조절이 필요한 특수 화물의 항공 수송을 위하여 온도 조절이 가능한 냉장/냉동 컨테이너 서비스 <strong>“Kooltainer(Korean Air Cool Container) Service”</strong>를 제공하여 드립니다.</p>
          <div class="table-wrap">
            <table class="data-table ac-tv-table">
              <thead>
                <tr>
                  <th style="width:18%;">Container Type</th>
                  <th style="text-align:center;">RKN (T *)</th>
                  <th style="text-align:center;">RKN (NT *)</th>
                  <th style="text-align:center;">RAP (NT)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Photo</th>
                  <td style="text-align:center;"><img src="images/uld/rkn.png" alt="RKN(T)" class="uld-photo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block'"/><span style="display:none">${svgUldThumb("rkn", "RKN")}</span></td>
                  <td style="text-align:center;"><img src="images/uld/rkn.png" alt="RKN(NT)" class="uld-photo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block'"/><span style="display:none">${svgUldThumb("rkn", "RKN")}</span></td>
                  <td style="text-align:center;"><img src="images/uld/rap.png" alt="RAP(NT)" class="uld-photo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block'"/><span style="display:none">${svgUldThumb("rap", "RAP")}</span></td>
                </tr>
                <tr><th>External Size (L/W/H)</th><td style="text-align:center;">61.5 x 60.4 x 64 inch</td><td style="text-align:center;">61.5 x 60.4 x 64 inch</td><td style="text-align:center;">88 x 125 x 64 inch</td></tr>
                <tr><th>Tare / Pivot WT</th><td style="text-align:center;">278 kg / 755 kg</td><td style="text-align:center;">260 kg / 755 kg</td><td style="text-align:center;">485 kg / 1,650 kg</td></tr>
                <tr><th>Max Weight</th><td style="text-align:center;">1,588 kg</td><td style="text-align:center;">1,588 kg</td><td style="text-align:center;">6,033 kg</td></tr>
                <tr><th>Volume</th><td style="text-align:center;">102.4 cuft</td><td style="text-align:center;">102.4 cuft</td><td style="text-align:center;">300.2 cuft</td></tr>
                <tr><th>온도 설정</th><td style="text-align:center;">외기보다 낮은 온도 설정 가능</td><td colspan="2" style="text-align:center;">온도 설정 기능 없음</td></tr>
                <tr><th>온도 범위</th><td style="text-align:center;">-20 ~ 20 ℃ (냉장 / 냉동)</td><td colspan="2" style="text-align:center;">냉장 / 냉동 유지</td></tr>
                <tr><th>온도 조절 방식</th><td style="text-align:center;">Dry Ice with fan (건전지)</td><td colspan="2" style="text-align:center;">Dry Ice 충전 only</td></tr>
                <tr><th>Dry Ice</th><td style="text-align:center;">160 kg</td><td style="text-align:center;">160 kg</td><td style="text-align:center;">320 kg (160kg each)</td></tr>
                <tr><th>Etc</th><td style="text-align:center;">D-cell 알카라인 배터리 8 or 16개 사용</td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div style="margin-top:10px; display:inline-block; background:#FEF3C7; padding:4px 8px; border-radius:4px; font-size:12px;">
            *(T): Temperature control unit (Dry-ice with fan), (NT): Non-temperature control unit(Dry-ice only).
          </div>
          ${customCoolRows.length > 0 ? `
            <h4 style="margin-top:18px;">추가 등록된 온도조절 컨테이너</h4>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>ULD Type</th><th>Max Capacity</th><th>Dimension</th><th>Utility</th><th>비고</th>${admin ? "<th>관리</th>" : ""}</tr></thead>
                <tbody>
                  ${customCoolRows.map((u) => `
                    <tr>
                      <td><strong>${esc(u.code)}</strong></td>
                      <td>${esc(u.maxCapacity)}</td>
                      <td>${esc(u.dimInch)}</td>
                      <td>${esc(u.utility)}</td>
                      <td>${esc(u.aircraft)}</td>
                      ${admin ? `<td><button type="button" class="btn btn-outline btn-sm btn-edit-uld" data-id="${esc(u.id)}">수정</button> <button type="button" class="btn btn-danger btn-sm btn-del-uld" data-id="${esc(u.id)}">삭제</button></td>` : ""}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : ""}
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="sub-tabs" style="margin-bottom:14px;">
          ${cats.map((c) => `<button type="button" class="sub-tab ${uldFilter === c ? "active" : ""}" data-ucat="${c}">${c}</button>`).join("")}
        </div>
        <div class="table-wrap">
          <table class="data-table uld-spec-table">
            <thead>
              <tr>
                <th style="text-align:center;">ULD Type (IATA Code)</th>
                <th style="text-align:center;">Max Capacity (Tare Weight)</th>
                <th style="text-align:center;">Dimension (Inch)</th>
                <th style="text-align:center;">Utility</th>
                <th style="text-align:center;">AirCraft Type</th>
                ${admin ? `<th style="text-align:center;">관리</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${rows.map((u) => {
                const imgSrc = u.imageUrl || (u.iconKey ? `images/uld/${u.iconKey}.png` : "");
                const showAcCell = u.acSpan !== 0;
                const spanAttr = u.acSpan > 1 ? `rowspan="${u.acSpan}"` : "";
                return `
                  <tr>
                    <td style="text-align:center;">
                      ${imgSrc ? `<img src="${esc(imgSrc)}" alt="${esc(u.code)}" class="uld-photo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block'" /><span style="display:none">${svgUldThumb(u.iconKey, u.code)}</span>` : svgUldThumb(u.iconKey, u.code)}
                      <div style="margin-top:4px;"><strong>${esc(u.code)}</strong></div>
                    </td>
                    <td style="text-align:center; white-space:pre-line;">${esc(u.maxCapacity)}</td>
                    <td style="text-align:center;">${esc(u.dimInch)}${u.dimCm ? `<br/><span style="font-size:11.5px; color:var(--text-muted);">(${esc(u.dimCm)} cm)</span>` : ""}</td>
                    <td style="text-align:center; white-space:pre-line;">${esc(u.utility)}</td>
                    ${showAcCell ? `<td ${spanAttr} style="text-align:center; white-space:pre-line; border-left:1px solid var(--border-light);">${esc(u.aircraft)}</td>` : ""}
                    ${admin ? `
                      <td style="text-align:center; white-space:nowrap;">
                        <button type="button" class="btn btn-outline btn-sm btn-edit-uld" data-id="${esc(u.id)}">수정</button>
                        <button type="button" class="btn btn-danger btn-sm btn-del-uld" data-id="${esc(u.id)}">삭제</button>
                      </td>` : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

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
    body.innerHTML = `
      <div class="card">
        <h4>탑재 가능성 확인 (Loadability Check)</h4>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:12px; align-items:end;">
          <div class="form-group" style="margin:0;"><label>길이 *</label><input type="number" id="ld-l" placeholder="예: 250" step="0.1" /></div>
          <div class="form-group" style="margin:0;"><label>폭 *</label><input type="number" id="ld-w" placeholder="예: 180" step="0.1" /></div>
          <div class="form-group" style="margin:0;"><label>높이 *</label><input type="number" id="ld-h" placeholder="예: 155" step="0.1" /></div>
          <div class="form-group" style="margin:0;">
            <label>단위</label>
            <div style="display:flex; gap:14px; padding:8px 0; white-space:nowrap;">
              <label style="display:inline-flex; align-items:center; gap:4px; margin:0; cursor:pointer;"><input type="radio" name="ld-unit" value="cm" checked /> cm</label>
              <label style="display:inline-flex; align-items:center; gap:4px; margin:0; cursor:pointer;"><input type="radio" name="ld-unit" value="in" /> in</label>
            </div>
          </div>
          <div class="form-group" style="margin:0; grid-column:span 2;">
            <label>기종 *</label>
            <select id="ld-ac">
              ${DEFAULT_LOADABILITY_AIRCRAFT.map((a, i) => `<option value="${i}">${esc(a.name)}</option>`).join("")}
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
            • 선택 기종 최대 허용 참고: <strong>${ac.maxL} x ${ac.maxW} x ${ac.maxH} cm</strong> (${esc(ac.note)})<br/>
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
      <div class="form-group"><label>기종명</label><input type="text" id="acf-model" value="${esc(existing?.model || "")}" required /></div>
      <div class="form-group"><label>이미지 경로 / URL (선택, 예: images/aircraft/b747-8f.png)</label><input type="text" id="acf-img" value="${esc(existing?.imageUrl || "")}" /></div>
      <div class="form-group"><label>제원 / 도어 / 홀드</label><textarea id="acf-specs" required>${esc(existing?.specs || "")}</textarea></div>
      <div class="form-group"><label>조업 유의사항</label><textarea id="acf-notes">${esc(existing?.notes || "")}</textarea></div>
      <button type="submit" class="btn btn-sky">저장</button>
    </form>
  `);
  document.getElementById("ac-form").onsubmit = async (e) => {
    e.preventDefault();
    await saveDocument("aircraft_specs", existing?.id, {
      ...(existing || {}),
      type: document.getElementById("acf-type").value,
      model: document.getElementById("acf-model").value.trim(),
      imageUrl: document.getElementById("acf-img").value.trim(),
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
      <div class="form-group"><label>ULD Type (IATA Code)</label><input type="text" id="uf-code" value="${esc(existing?.code || "")}" required /></div>
      <div class="form-group"><label>이미지 경로 / URL (선택, 예: images/uld/ake.png)</label><input type="text" id="uf-img" value="${esc(existing?.imageUrl || "")}" /></div>
      <div class="form-group"><label>Max Capacity (Tare Weight)</label><input type="text" id="uf-cap" value="${esc(existing?.maxCapacity || "")}" required /></div>
      <div class="form-group"><label>Dimension (Inch)</label><input type="text" id="uf-in" value="${esc(existing?.dimInch || "")}" required /></div>
      <div class="form-group"><label>Dimension (cm)</label><input type="text" id="uf-cm" value="${esc(existing?.dimCm || "")}" /></div>
      <div class="form-group"><label>Utility</label><input type="text" id="uf-util" value="${esc(existing?.utility || "")}" /></div>
      <div class="form-group"><label>Aircraft Type</label><textarea id="uf-ac">${esc(existing?.aircraft || "")}</textarea></div>
      <button type="submit" class="btn btn-sky">저장</button>
    </form>
  `);
  document.getElementById("uld-form").onsubmit = async (e) => {
    e.preventDefault();
    await saveDocument("uld_specs", existing?.id, {
      ...(existing || {}),
      category: document.getElementById("uf-cat").value,
      code: document.getElementById("uf-code").value.trim(),
      imageUrl: document.getElementById("uf-img").value.trim(),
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