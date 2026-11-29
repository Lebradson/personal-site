import { initTheme } from "./theme.js";
import { getLang, loadContent, initLangToggle, applyStatic } from "./i18n.js";
import { renderAll } from "./render.js";
import { initProgress, initBackToTop, initScrollSpy, initSectionToggles } from "./ui.js";
import { initCarousels } from "./carousel.js";

async function paint(lang) {
  try {
    const data = await loadContent(lang);
    applyStatic(data);
    renderAll(data);
    initScrollSpy(); // re-bind: sections now have real heights
    initCarousels(); // initialize all carousels on page
  } catch (err) {
    document.querySelector("main").innerHTML = `
      <div style="padding:4rem 0">
        <h2>Content failed to load</h2>
        <p style="color:var(--muted)">${err.message}</p>
        <p style="color:var(--muted)">If you opened this file directly, serve it instead —
        right-click <code>index.html</code> → <em>Open with Live Server</em>.</p>
      </div>`;
    console.error(err);
  }
}

initTheme();
initProgress();
initBackToTop();
initSectionToggles();
initLangToggle(paint);
document.documentElement.lang = getLang() === "fr" ? "fr" : "en";
paint(getLang());
