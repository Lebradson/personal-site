export function initProgress() {
  const bar = document.getElementById("progress");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = `${h > 0 ? (scrollY / h) * 100 : 0}%`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

export function initBackToTop() {
  const btn = document.getElementById("to-top");
  addEventListener("scroll", () => {
    btn.classList.toggle("is-visible", scrollY > 500);
  }, { passive: true });
  btn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

export function initScrollSpy() {
  const links = [...document.querySelectorAll(".nav-links a")];
  const map = new Map();
  links.forEach((a) => {
    const sec = document.querySelector(a.getAttribute("href"));
    if (sec) map.set(sec, a);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
            links.forEach((a) => a.removeAttribute("aria-current"));
      map.get(e.target)?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  map.forEach((_a, sec) => io.observe(sec));
}

/** Collapsible headers: whole sections (Creative / Outreach) and the
 *  Experience, Research and Engineering Projects subsections. Each button collapses only
 *  its own block. */
export function initSectionToggles() {
  document.querySelectorAll(".section-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wasExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!wasExpanded));
      btn.closest(".subsection, .section").toggleAttribute("data-collapsed", wasExpanded);
    });
  });
}
