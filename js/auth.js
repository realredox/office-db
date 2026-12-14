import {
  isConfigured, enterDemoMode, loginWithEmail, logoutUser,
  sendResetEmail, changeUserPassword, getCurrentUser, isAdminUser,
  fetchAllowedUsers, addAllowedUser, removeAllowedUser
} from "./firebase-service.js";
import { openModal, closeModal } from "./router.js";

export function bindAuthEvents() {
  const loginForm = document.getElementById("login-form");
  const resetBtn = document.getElementById("btn-reset-pw");
  const demoBtn = document.getElementById("btn-demo-preview");
  const setupNotice = document.getElementById("setup-notice");

  if (!isConfigured()) setupNotice?.classList.remove("hidden");

  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const pw = document.getElementById("login-password").value;
    try {
      showAuthMsg("로그인 확인 중...", false);
      await loginWithEmail(email, pw);
      hideAuthMsg();
    } catch (err) {
      showAuthMsg(`로그인 실패: ${err.message}`, true);
    }
  });

  resetBtn?.addEventListener("click", async () => {
    const email = document.getElementById("login-email").value.trim();
    if (!email) {
      showAuthMsg("먼저 상단 이메일 입력칸에 본인 이메일 주소를 입력해 주세요.", true);
      return;
    }
    try {
      await sendResetEmail(email);
      showAuthMsg(`${email} 로 비밀번호 설정/재설정 메일을 발송했습니다. 메일함을 확인하세요.`, false);
    } catch (err) {
      showAuthMsg(`메일 발송 실패: ${err.message}`, true);
    }
  });

  demoBtn?.addEventListener("click", () => enterDemoMode());
}

export function renderAuthHeader() {
  const box = document.getElementById("header-auth-box");
  const user = getCurrentUser();
  if (!user) {
    box.innerHTML = `<span style="color:var(--text-muted)">로그인 필요</span>`;
    return;
  }

  const admin = isAdminUser();
  const badge = user.isDemo
    ? `<span class="demo-pill">데모 관리자</span>`
    : admin
    ? `<span class="admin-pill">관리자</span>`
    : `<span class="badge badge-cargo">열람자</span>`;

  box.innerHTML = `
    ${badge}
    <span style="max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${user.email}">${user.email}</span>
    ${admin ? `<button type="button" class="btn btn-outline btn-sm" id="btn-manage-users">사용자 관리</button>` : ""}
    <button type="button" class="btn btn-outline btn-sm" id="btn-my-pw">비번변경</button>
    <button type="button" class="btn btn-navy btn-sm" id="btn-logout">로그아웃</button>
  `;

  document.getElementById("btn-logout")?.addEventListener("click", () => logoutUser());
  document.getElementById("btn-my-pw")?.addEventListener("click", openChangePasswordModal);
  document.getElementById("btn-manage-users")?.addEventListener("click", openAllowedUsersModal);
}

function openChangePasswordModal() {
  openModal("내 비밀번호 변경", `
    <form id="pw-change-form">
      <div class="form-group">
        <label>새 비밀번호 (6자 이상)</label>
        <input type="password" id="new-pw-input" minlength="6" required />
      </div>
      <button type="submit" class="btn btn-sky">비밀번호 변경 저장</button>
    </form>
  `);
  document.getElementById("pw-change-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await changeUserPassword(document.getElementById("new-pw-input").value);
      alert("비밀번호가 변경되었습니다.");
      closeModal();
    } catch (err) {
      alert(`오류 (재로그인 후 시도해 주세요): ${err.message}`);
    }
  });
}

async function openAllowedUsersModal() {
  const users = await fetchAllowedUsers();
  const rows = users.map((u) => `
    <tr>
      <td>${u.email}</td>
      <td>${u.note || "-"}</td>
      <td>${u.addedAt || ""}</td>
      <td><button type="button" class="btn btn-danger btn-sm btn-del-user" data-email="${u.email}">삭제</button></td>
    </tr>
  `).join("");

  openModal("허용 사용자(열람자) 관리", `
    <p style="font-size:12.5px; color:var(--text-muted); margin-top:0;">
      1) Firebase 콘솔 &gt; Authentication에서 사용자 이메일을 추가한 뒤, 2) 아래 허용 목록에도 등록하면 해당 사용자가 열람할 수 있습니다.
    </p>
    <form id="add-user-form" style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
      <input type="email" id="allow-email" placeholder="초대할 이메일" required style="flex:1; padding:8px; border:1px solid var(--border); border-radius:4px;" />
      <input type="text" id="allow-note" placeholder="이름/비고" style="width:140px; padding:8px; border:1px solid var(--border); border-radius:4px;" />
      <button type="submit" class="btn btn-sky">허용 추가</button>
    </form>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>이메일</th><th>비고</th><th>등록일</th><th>삭제</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="4">등록된 열람자가 없습니다.</td></tr>`}</tbody>
      </table>
    </div>
  `);

  document.getElementById("add-user-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    await addAllowedUser(
      document.getElementById("allow-email").value,
      document.getElementById("allow-note").value
    );
    openAllowedUsersModal();
  });

  document.querySelectorAll(".btn-del-user").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await removeAllowedUser(btn.dataset.email);
      openAllowedUsersModal();
    });
  });
}

function showAuthMsg(text, isError) {
  const el = document.getElementById("auth-message");
  el.textContent = text;
  el.classList.remove("hidden");
  el.classList.toggle("error", isError);
}
function hideAuthMsg() {
  document.getElementById("auth-message").classList.add("hidden");
}