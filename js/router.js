const modules = new Map();
let currentRoute = "dashboard";
let currentParams = {};

export function registerModule(name, mod) {
  modules.set(name, mod);
}

export async function navigateTo(route, params = {}) {
  currentRoute = route;
  currentParams = params;
  const main = document.getElementById("app-main");
  const mod = modules.get(route);

  document.querySelectorAll("[data-route]").forEach((el) => {
    el.classList.toggle("active", el.dataset.route === route);
  });

  if (!mod) {
    main.innerHTML = `<div class="card">등록되지 않은 메뉴입니다: ${route}</div>`;
    return;
  }
  await mod.render(main, params);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function refreshCurrentRoute() {
  return navigateTo(currentRoute, currentParams);
}

export function openModal(title, htmlContent) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = htmlContent;
  document.getElementById("app-modal").classList.remove("hidden");
}

export function closeModal() {
  document.getElementById("app-modal").classList.add("hidden");
}