import { APP_CONFIG, HEADER_MENUS, NAVY_TABS } from "./config.js";
import { initFirebase, subscribeAuth } from "./firebase-service.js";
import { bindAuthEvents, renderAuthHeader } from "./auth.js";
import { registerModule, navigateTo, closeModal } from "./router.js";

import * as dashboardMod from "./modules/dashboard.js";
import * as manualsMod from "./modules/manuals.js";
import * as stationMod from "./modules/station-file.js";
import * as aircraftMod from "./modules/aircraft.js";
import * as toolsMod from "./modules/tools.js";

function applyBranding() {
  document.getElementById("header-site-title").textContent = APP_CONFIG.siteTitle;
  document.getElementById("header-company-name").textContent = APP_CONFIG.companyName;
  document.getElementById("auth-company-badge").textContent = APP_CONFIG.companyName;
  document.getElementById("footer-company-copy").textContent = `© ${APP_CONFIG.companyName} · Loadmaster Operations Hub`;
}

function buildNavigation() {
  const headerLinks = document.getElementById("header-menu-links");
  headerLinks.innerHTML = HEADER_MENUS.map((m) =>
    `<button type="button" class="header-link" data-route="${m.route}" data-params='${JSON.stringify(m.params)}'>${m.label}</button>`
  ).join("");

  const navyTabs = document.getElementById("navy-quick-tabs");
  navyTabs.innerHTML = NAVY_TABS.map((t) =>
    `<button type="button" class="navy-tab" data-route="${t.route}" data-params='${JSON.stringify(t.params)}'>${t.label}</button>`
  ).join("");

  document.querySelectorAll("[data-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const params = JSON.parse(btn.dataset.params || "{}");
      navigateTo(btn.dataset.route, params);
      document.getElementById("header-nav").classList.remove("open");
    });
  });

  document.getElementById("brand-home").addEventListener("click", () => navigateTo("dashboard", {}));
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("header-nav").classList.toggle("open");
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("app-modal").addEventListener("click", (e) => {
    if (e.target.id === "app-modal") closeModal();
  });
}

function boot() {
  applyBranding();
  buildNavigation();

  registerModule("dashboard", dashboardMod);
  registerModule("manuals", manualsMod);
  registerModule("station-file", stationMod);
  registerModule("aircraft", aircraftMod);
  registerModule("tools", toolsMod);

  initFirebase();
  bindAuthEvents();

  subscribeAuth((user) => {
    renderAuthHeader();
    const authGate = document.getElementById("auth-gate");
    const appMain = document.getElementById("app-main");

    if (user) {
      authGate.classList.add("hidden");
      appMain.classList.remove("hidden");
      navigateTo("dashboard", {});
    } else {
      appMain.classList.add("hidden");
      authGate.classList.remove("hidden");
    }
  });
}

boot();