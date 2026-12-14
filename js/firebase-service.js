import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getAuth, signInWithEmailAndPassword, signOut,
  sendPasswordResetEmail, updatePassword, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  getFirestore, collection, getDocs, doc, setDoc, deleteDoc
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { APP_CONFIG } from "./config.js";

let app = null;
let auth = null;
let db = null;
let demoUser = null;
let authListeners = [];

export function isConfigured() {
  return Boolean(APP_CONFIG.firebaseConfig?.apiKey && APP_CONFIG.firebaseConfig.apiKey !== "YOUR_API_KEY");
}

export function isDemoMode() {
  return !isConfigured() && demoUser !== null;
}

export function initFirebase() {
  if (!isConfigured()) return;
  app = initializeApp(APP_CONFIG.firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  onAuthStateChanged(auth, (user) => {
    authListeners.forEach((cb) => cb(user));
  });
}

export function enterDemoMode() {
  demoUser = { email: APP_CONFIG.adminEmails[0] || "demo-admin@office-db", uid: "demo-admin", isDemo: true };
  authListeners.forEach((cb) => cb(demoUser));
}

export function subscribeAuth(cb) {
  authListeners.push(cb);
  if (auth) cb(auth.currentUser);
  else cb(demoUser);
}

export function getCurrentUser() {
  if (auth) return auth.currentUser;
  return demoUser;
}

export function isAdminUser() {
  const user = getCurrentUser();
  if (!user) return false;
  if (user.isDemo) return true;
  const email = (user.email || "").toLowerCase();
  return APP_CONFIG.adminEmails.map((e) => e.toLowerCase()).includes(email);
}

export async function getCurrentIdToken() {
  if (!auth?.currentUser) return null;
  return auth.currentUser.getIdToken();
}

export async function loginWithEmail(email, password) {
  if (!auth) throw new Error("Firebase 설정이 완료되지 않았습니다.");
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function logoutUser() {
  if (demoUser) {
    demoUser = null;
    authListeners.forEach((cb) => cb(null));
    return;
  }
  if (auth) await signOut(auth);
}

export async function sendResetEmail(email) {
  if (!auth) throw new Error("Firebase 설정이 완료되지 않았습니다.");
  return sendPasswordResetEmail(auth, email.trim());
}

export async function changeUserPassword(newPassword) {
  if (!auth?.currentUser) throw new Error("실서버 로그인 상태에서만 변경 가능합니다.");
  return updatePassword(auth.currentUser, newPassword);
}

// --- Firestore CRUD (미설정/데모 모드 시 localStorage 자동 대체) ---
function lsKey(colName) { return `office_db_${colName}`; }

export async function fetchCollection(colName, fallbackItems = []) {
  if (!db) {
    const raw = localStorage.getItem(lsKey(colName));
    if (raw) return JSON.parse(raw);
    localStorage.setItem(lsKey(colName), JSON.stringify(fallbackItems));
    return [...fallbackItems];
  }
  const snap = await getDocs(collection(db, colName));
  if (snap.empty && fallbackItems.length > 0) {
    return [...fallbackItems];
  }
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function saveDocument(colName, id, data) {
  const docId = id || `${colName}-${Date.now()}`;
  const payload = { ...data, id: docId };
  if (!db) {
    const list = await fetchCollection(colName, []);
    const idx = list.findIndex((item) => item.id === docId);
    if (idx >= 0) list[idx] = payload;
    else list.unshift(payload);
    localStorage.setItem(lsKey(colName), JSON.stringify(list));
    return docId;
  }
  await setDoc(doc(db, colName, docId), payload, { merge: true });
  return docId;
}

export async function deleteDocument(colName, id) {
  if (!db) {
    const list = await fetchCollection(colName, []);
    const filtered = list.filter((item) => item.id !== id);
    localStorage.setItem(lsKey(colName), JSON.stringify(filtered));
    return;
  }
  await deleteDoc(doc(db, colName, id));
}

export async function fetchAllowedUsers() {
  return fetchCollection("allowed_users", []);
}

export async function addAllowedUser(email, note = "") {
  const clean = email.trim().toLowerCase();
  return saveDocument("allowed_users", clean, { email: clean, note, addedAt: new Date().toISOString().slice(0, 10) });
}

export async function removeAllowedUser(email) {
  return deleteDocument("allowed_users", email.trim().toLowerCase());
}