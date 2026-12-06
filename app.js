const DEFAULT_LANG = "el";

function getI18N() {
  if (typeof I18N !== "undefined") return I18N;
  if (typeof window !== "undefined" && window.I18N) return window.I18N;
  return null;
}

function applyI18n(lang) {
  const dict = getI18N();
  if (!dict || !dict[lang]) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = dict[lang][key];

    if (typeof val === "undefined") return;

    el.textContent = val;
  });
}

function setLang(lang) {
  const normalized = lang === "en" || lang === "el" ? lang : DEFAULT_LANG;
  document.documentElement.setAttribute("data-lang", normalized);
  document.documentElement.lang = normalized;
  localStorage.setItem("parkat_lang", normalized);

  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = normalized === "el" ? "EN" : "ΕΛ";

  applyI18n(normalized);
}

function initLang() {
  const saved = localStorage.getItem("parkat_lang");
  setLang(saved || DEFAULT_LANG);

  const btn = document.getElementById("langToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const current = localStorage.getItem("parkat_lang") || DEFAULT_LANG;
      setLang(current === "el" ? "en" : "el");
    });
  }
}

window.addEventListener("DOMContentLoaded", initLang);
