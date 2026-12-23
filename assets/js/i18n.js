/* French is hidden for now: add "fr" back here and remove `hidden` from #lang-btn in index.html */
export const LANGS = ["en"];

export function getLang() {
  const saved = localStorage.getItem("lang");
  return LANGS.includes(saved) ? saved : "en";
}

export async function loadContent(lang) {
  const res = await fetch(`content/${lang}.json`, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Cannot load content/${lang}.json (${res.status})`);
  return res.json();
}

export function initLangToggle(onChange) {
  const btn = document.getElementById("lang-btn");
  const paint = () => { btn.textContent = getLang() === "en" ? "FR" : "EN"; };
  paint();
  btn.addEventListener("click", async () => {
    const next = getLang() === "en" ? "fr" : "en";
    localStorage.setItem("lang", next);
    document.documentElement.lang = next === "fr" ? "fr" : "en";
    paint();
    await onChange(next);
  });
}

/** Fill any [data-i18n="a.b.c"] element from the content tree. */
export function applyStatic(data) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = el.dataset.i18n.split(".").reduce((o, k) => (o == null ? o : o[k]), data);
    if (typeof val === "string") el.textContent = val;
  });
}
