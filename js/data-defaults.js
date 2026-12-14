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
    status: "진행중", // 진행중 | 기간한정 | 종료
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
    specs: "Main Deck: 최대 34개 PMC / Side Door: 340 x 304 cm / Nose Door: 248 x 312 cm / Lower Deck: LD-14 (AKE/PMC 혼재)",
    notes: "Nose Door 장척물 탑재 가능. Main Deck 최대 허용 중량 및 Floor Loading Limit 확인 필수."
  },
  {
    id: "ac-b747-400erf",
    type: "화물기",
    model: "B747-400ERF",
    specs: "Main Deck: 30개 PMC / Side Door: 340 x 304 cm / Nose Door: 248 x 312 cm / Lower Deck: 9개 PMC + 2 AKE",
    notes: "Tail Tipping 방지를 위한 Load Sequence 및 CG 관리 유의."
  },
  {
    id: "ac-b777f",
    type: "화물기",
    model: "B777F",
    specs: "Main Deck: 27개 PMC (96x125) / Main Cargo Door: 372 x 305 cm / Lower Deck: 10개 PMC + 4 AKE",
    notes: "Nose Door 없음. 모든 장척물은 Main Side Cargo Door 회전 반입 각도 확인 필요."
  },
  {
    id: "ac-b777-300er",
    type: "여객기",
    model: "B777-300ER (B77W)",
    specs: "Lower Deck 전용 / Fwd Door: 269 x 167 cm / Aft Door: 269 x 167 cm / 최대 44 AKE 또는 14 PMC",
    notes: "여객기 Belly 탑재 규격 준수 (높이 최대 160~162cm 이내 Build-up)."
  },
  {
    id: "ac-a350-900",
    type: "여객기",
    model: "A350-900 (359)",
    specs: "Lower Deck 전용 / Cargo Door: 270 x 170 cm / 최대 36 AKE 또는 11 PMC",
    notes: "전방/후방 홀드 컨투어 확인."
  },
  {
    id: "ac-temp-vent",
    type: "기종별 온도 및 환기",
    model: "온도/환기 제어 요약 (화물기 · 여객기)",
    specs: "AVI / PER / RKN 탑재 시 Bulk/Aft/Fwd Hold 온도 조절 가능 범위(통상 4°C~25°C) 기종별 상이",
    notes: "Live Animal(AVI) 및 Dry Ice(ICE) 탑재 시 환기(Ventilation) 및 NOTOC 기재 필수."
  }
];

export const DEFAULT_ULD_SPECS = [
  {
    id: "uld-ake",
    category: "컨테이너",
    code: "LD3 Container (AKE)",
    maxCapacity: "1,588 kg (Tare ~82-114 kg)",
    dimInch: "60.4 x 61.5 x 64",
    dimCm: "153 x 156 x 163",
    utility: "General Cargo / Baggage",
    aircraft: "B747F, B777F, B77W, B789, A359, A333, A388"
  },
  {
    id: "uld-alf",
    category: "컨테이너",
    code: "LD6 Container (ALF)",
    maxCapacity: "3,175 kg (Tare ~210 kg)",
    dimInch: "60.4 x 125 x 64",
    dimCm: "153 x 318 x 163",
    utility: "General Cargo",
    aircraft: "B747F, B777F, B77W, A359, A333"
  },
  {
    id: "uld-aap",
    category: "컨테이너",
    code: "LD9 Container (AAP)",
    maxCapacity: "6,033 kg (Tare ~277 kg)",
    dimInch: "88 x 125 x 64",
    dimCm: "224 x 318 x 163",
    utility: "General Cargo",
    aircraft: "B747F, B777F, B77W, A333"
  },
  {
    id: "uld-pmc",
    category: "팔레트",
    code: "PMC Pallet (P6P)",
    maxCapacity: "6,804 kg (Tare ~110-120 kg)",
    dimInch: "96 x 125 x (64 / 96 / 118)",
    dimCm: "244 x 318 x (163 / 244 / 300)",
    utility: "Main Deck / Lower Deck 표준 팔레트",
    aircraft: "B747F, B777F, B77W, A359, A333, B789"
  },
  {
    id: "uld-pag",
    category: "팔레트",
    code: "PAG Pallet (P1P)",
    maxCapacity: "6,033 kg (Tare ~105 kg)",
    dimInch: "88 x 125 x (64 / 96)",
    dimCm: "224 x 318 x (163 / 244)",
    utility: "General Cargo",
    aircraft: "B747F, B777F, B763F"
  },
  {
    id: "uld-pga",
    category: "팔레트",
    code: "20ft Pallet (PGA)",
    maxCapacity: "11,340 kg (Tare ~500 kg)",
    dimInch: "96 x 238.5 x 96",
    dimCm: "244 x 606 x 244",
    utility: "초장척/중량 화물 (Main Deck 전용)",
    aircraft: "B747-8F, B747-400F, B777F"
  },
  {
    id: "uld-rkn",
    category: "온도조절 컨테이너",
    code: "LD3 Refrigerated (RKN)",
    maxCapacity: "1,588 kg (Tare ~253-276 kg)",
    dimInch: "60.4 x 61.5 x 64",
    dimCm: "153 x 156 x 163",
    utility: "Perishable / Pharma (Active Temp Control)",
    aircraft: "B747F, B777F, B77W, A359, A333"
  },
  {
    id: "uld-rap",
    category: "온도조절 컨테이너",
    code: "LD9 Active Cool (RAP)",
    maxCapacity: "6,033 kg (Tare ~1,100 kg)",
    dimInch: "88 x 125 x 64",
    dimCm: "224 x 318 x 163",
    utility: "Pharma / Frozen Active Control",
    aircraft: "B747F, B777F, B77W, A359"
  }
];

export const DEFAULT_LOADABILITY_AIRCRAFT = [
  { name: "Boeing 747-8F / 747-400F (Main Deck - Side/Nose)", maxL: 600, maxW: 240, maxH: 295, note: "20ft/16ft 팔레트 및 Nose Door 장척물 가능 (문 높이 304cm / Nose 폭 248cm)" },
  { name: "Boeing 777F (Main Deck)", maxL: 580, maxW: 240, maxH: 295, note: "Side Cargo Door 372 x 305 cm (장척물 회전 반입 확인 필요)" },
  { name: "Widebody Lower Deck (B747F/B777F/B77W/A359)", maxL: 310, maxW: 238, maxH: 160, note: "Lower Deck 최대 높이 약 160cm (도어 269 x 167 cm 기준)" },
  { name: "B767-300F (Main Deck)", maxL: 310, maxW: 220, maxH: 240, note: "Main Deck PAG/PMC 기준 높이 최대 240cm" },
  { name: "Narrowbody Lower Deck (B737F / A321)", maxL: 210, maxW: 145, maxH: 110, note: "소형기/벌크 홀드 기준" }
];

// Vinyl.py CRITERIA 1:1 이식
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