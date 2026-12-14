/**
 * [Script Properties 필수 설정값]
 * - GEMINI_API_KEY       : Google AI Studio에서 발급한 Gemini API 키
 * - FIREBASE_WEB_API_KEY : Firebase 프로젝트 설정의 웹 API Key (토큰 검증용)
 * - DRIVE_FOLDER_ID      : 매뉴얼 PDF들이 들어있는 Google Drive 폴더 ID
 * - ALLOWED_EMAILS       : (선택) 콤마 구분 허용 이메일. 비워두면 Firebase 유효 로그인 계정 전체 허용
 * - GEMINI_MODEL         : (선택) 기본값 gemini-3.5-flash-lite
 */
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const idToken = body.idToken || "";
    const question = (body.question || "").trim();
    const airlineCode = (body.airlineCode || "").trim().toUpperCase();

    if (!idToken || !question) {
      return jsonOut({ error: "인증 토큰 또는 질문이 누락되었습니다." });
    }

    // 1. Firebase ID Token 검증
    const userEmail = verifyFirebaseToken_(idToken);
    if (!userEmail) {
      return jsonOut({ error: "유효하지 않거나 만료된 로그인 토큰입니다. 다시 로그인해 주세요." });
    }

    const props = PropertiesService.getScriptProperties();
    const allowedRaw = props.getProperty("ALLOWED_EMAILS") || "";
    if (allowedRaw.trim()) {
      const allowedList = allowedRaw.split(",").map(function (s) { return s.trim().toLowerCase(); });
      if (allowedList.indexOf(userEmail.toLowerCase()) === -1) {
        return jsonOut({ error: "AI 사용 권한이 없는 계정입니다." });
      }
    }

    // 2. 지정된 Google Drive 폴더에서 PDF 수집 (항공사 코드 필터 우선 적용)
    const folderId = props.getProperty("DRIVE_FOLDER_ID");
    if (!folderId) return jsonOut({ error: "DRIVE_FOLDER_ID가 설정되지 않았습니다." });

    const folder = DriveApp.getFolderById(folderId);
    const files = folder.getFilesByType(MimeType.PDF);
    const pdfParts = [];
    const sourceNames = [];
    let totalBytes = 0;
    const MAX_BYTES = 14 * 1024 * 1024; // GAS 전송 안전 상한 약 14MB

    while (files.hasNext()) {
      const file = files.next();
      const name = file.getName();
      if (airlineCode && name.toUpperCase().indexOf(airlineCode) === -1) continue;
      const size = file.getSize();
      if (totalBytes + size > MAX_BYTES) continue;

      const b64 = Utilities.base64Encode(file.getBlob().getBytes());
      pdfParts.push({ inlineData: { mimeType: "application/pdf", data: b64 } });
      sourceNames.push(name);
      totalBytes += size;
      if (pdfParts.length >= 6) break;
    }

    if (pdfParts.length === 0) {
      return jsonOut({
        answer: "해당 조건에 맞는 PDF 문서를 구글 드라이브 폴더에서 찾지 못했습니다. 파일명(예: CV_manual.pdf)이나 폴더를 확인해 주세요.",
        sources: []
      });
    }

    // 3. Gemini API 호출
    const geminiKey = props.getProperty("GEMINI_API_KEY");
    const model = props.getProperty("GEMINI_MODEL") || "gemini-3.5-flash-lite";
    const url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent";

    const sysText =
      "당신은 항공 화물 조업사 외항기 Loadmaster 지원 AI입니다. " +
      "반드시 첨부된 PDF 문서 내용에만 근거하여 정확히 답변하세요. " +
      "문서에 없는 내용은 절대 추측하거나 지어내지 말고 '첨부된 PDF에서 해당 규정을 찾을 수 없습니다'라고 답하세요. " +
      "위험물/특수화물(ELI, MAG, RMD 등) 규정은 조건과 제한 사항을 빠짐없이 한국어로 명확히 정리하세요.";

    const userPrompt = (airlineCode ? "[대상 항공사: " + airlineCode + "]\n" : "") + "질문: " + question;
    const parts = pdfParts.concat([{ text: userPrompt }]);

    const payload = {
      systemInstruction: { parts: [{ text: sysText }] },
      contents: [{ role: "user", parts: parts }],
      generationConfig: { temperature: 0.1 }
    };

    const res = UrlFetchApp.fetch(url, {
      method: "post",
      contentType: "application/json",
      headers: { "x-goog-api-key": geminiKey },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    const json = JSON.parse(res.getContentText());
    if (json.error) return jsonOut({ error: json.error.message });

    const answer = json.candidates && json.candidates[0] && json.candidates[0].content &&
      json.candidates[0].content.parts && json.candidates[0].content.parts[0].text
      ? json.candidates[0].content.parts[0].text
      : "응답을 해석하지 못했습니다.";

    return jsonOut({ answer: answer, sources: sourceNames });
  } catch (err) {
    return jsonOut({ error: err.message });
  }
}

function verifyFirebaseToken_(idToken) {
  const apiKey = PropertiesService.getScriptProperties().getProperty("FIREBASE_WEB_API_KEY");
  if (!apiKey) return null;
  const res = UrlFetchApp.fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey),
    {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({ idToken: idToken }),
      muteHttpExceptions: true
    }
  );
  if (res.getResponseCode() !== 200) return null;
  const data = JSON.parse(res.getContentText());
  return data.users && data.users[0] && data.users[0].email ? data.users[0].email : null;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}