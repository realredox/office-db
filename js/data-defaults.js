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