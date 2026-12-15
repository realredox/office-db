export const APP_CONFIG = {
  siteTitle: "OFFICE-DB",
  companyName: "Kim myungil", // ★ 몇 달 후 회사명 변경 시 여기 1줄만 수정

  // 관리자 이메일 (소문자) - Firestore 보안 규칙(firestore.rules)과 반드시 일치시킬 것
  adminEmails: ["realredox@gmail.com"],

  // airpulse-db 스케줄 데이터 경로 (CSV 또는 JSON 지원)
airpulseScheduleUrl: "https://storage.googleapis.com/airpulse-icn-data-2026/flight_db.json",

  // GAS AI PDF 중계기 웹 앱 URL (gas/Code.gs 배포 후 URL 입력)
  gasAiProxyUrl: "",

  // Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 복사한 값 붙여넣기
  firebaseConfig: {
  apiKey: "AIzaSyBbcju1CB6_vBijp-Q83iBtdjpvLlU6Qg0",
  authDomain: "office-db-3fe49.firebaseapp.com",
  projectId: "office-db-3fe49",
  storageBucket: "office-db-3fe49.firebasestorage.app",
  messagingSenderId: "781986557104",
  appId: "1:781986557104:web:598357aea876b08e201f75",
  measurementId: "G-P162FXPWBE"
}
};

// 상단 화이트 헤더 우측 메뉴 (Station File은 로그인 앞 배치)
export const HEADER_MENUS = [
  { id: "manuals",      label: "업무 매뉴얼",   route: "manuals",      params: { tab: "manual" } },
  { id: "airlines",     label: "항공사별 규정", route: "manuals",      params: { tab: "airline" } },
  { id: "special",      label: "특수화물/서식", route: "manuals",      params: { tab: "special" } },
  { id: "links",        label: "연락처/링크",   route: "manuals",      params: { tab: "contact" } },
  { id: "station-file", label: "Station File",  route: "station-file", params: {} }
];

// 상단 네이비 4단 퀵 탭
export const NAVY_TABS = [
  { id: "dashboard", label: "전체 대시보드",    route: "dashboard", params: {} },
  { id: "aircraft",  label: "기종별 메뉴얼",    route: "aircraft",  params: { sub: "specs" } },
  { id: "handling",  label: "항공사별 핸들링",  route: "manuals",   params: { tab: "airline" } },
  { id: "tools",     label: "유용한 링크/서식", route: "tools",     params: { sub: "vinyl" } }
];

// '유용한 링크/서식' 내부 하위 탭
export const TOOL_SUBTABS = [
  { id: "vinyl", label: "비닐 계산기" },
  { id: "calc",  label: "업무 계산기" },
  { id: "ai",    label: "AI 매뉴얼 검색" },
  { id: "links", label: "링크/서식 모음" }
];