const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* allow **bold**, *italic*, ==mark== , [text](url) in JSON strings */
const md = (s = "") => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/==(.+?)==/g, '<mark class="mark">$1</mark>')
  .replace(/\*(.+?)\*/g, "<em>$1</em>")
  .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');

const ICON = {
  mail: `<path d="M4 4h16v16H4z"/><path d="M22 6l-10 7L2 6"/>`,
  doc:  `<path d="M14 2H6v20h12V8z"/><path d="M14 2v6h6"/>`,
  link: `<path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>`,
  info: `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>`,
  pin:  `<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>`,
  chev: `<path d="M6 9l6 6 6-6"/>`,
  chevLeft: `<path d="M15 19l-7-7 7-7"/>`,
  chevRight: `<path d="M9 5l7 7-7 7"/>`,
  github: `<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 00-1-2.6c3-.3 6-1.5 6-6.6a5 5 0 00-1.4-3.5 4.6 4.6 0 00-.1-3.5s-1.4-.4-4.5 1.7a12 12 0 00-6 0C6 .4 4.5.8 4.5.8a4.6 4.6 0 00-.1 3.5A5 5 0 003 7.8c0 5 3 6.3 6 6.6a3.4 3.4 0 00-1 2.6V21"/>`,
  linkedin: `<path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4V9h4v1a6 6 0 012-2z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>`,
  mic: `<path d="M12 3a3 3 0 013 3v6a3 3 0 11-6 0V6a3 3 0 013-3z"/><path d="M5 11a7 7 0 0014 0"/><path d="M12 18v3"/><path d="M8 21h8"/>`,
  drop: `<path d="M12 2.7c-3.3 4-6 7.5-6 11a6 6 0 0012 0c0-3.5-2.7-7-6-11z"/>`,
  youtube: `<path d="M22 12c0-4.4-1-7-10-7S2 7.6 2 12s1 7 10 7 10-2.6 10-7z"/><path d="M10 9l5 3-5 3V9z"/>`,
};

const svg = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[name] || ""}</svg>`;

/* "coming soon" label — JSON value true → "Coming soon", "2027" → "Coming 2027" */
const soonText = (d, v) => (v === true ? d.ui.soon || "Coming soon" : `${d.ui.coming || "Coming"} ${v}`);
const soonPill = (d, v) => `<span class="soon-pill">${esc(soonText(d, v))}</span>`;

/* social icons: entries with an empty url are hidden until a link is added */
const socialLinks = (list = []) => list.filter((s) => s.url).map((s) =>
  `<a class="icon-btn" href="${esc(s.url)}" aria-label="${esc(s.type)}"
      target="_blank" rel="noopener">${svg(s.type)}</a>`).join("");

/* ── hero ─────────────────────────────────────── */
function renderHero(d) {
  const m = d.meta, h = d.hero;
  const affil = (h.affiliation || [])
    .map((a) => (a.url ? `<a href="${esc(a.url)}">${esc(a.label)}</a>` : esc(a.label)))
    .join(" · ");
  const kw = (h.keywords || []).map((k) => `<li>${esc(k)}</li>`).join("");
  const socials = socialLinks(h.socials);

  $("hero").innerHTML = `
    <div class="portrait-wrap">
      <img class="portrait" src="${esc(m.portrait)}" alt="Headshot of ${esc(m.name)}">
    </div>
    <div>
      <p class="kicker">${esc(h.kicker)}</p>
      <h1>${esc(m.name)}${m.nickname ? ` <span class="nick">(${esc(m.nickname)})</span>` : ""}</h1>
      <p class="role">${esc(m.role)}</p>
      ${m.dept ? `<p class="dept">${esc(m.dept)}</p>` : ""}
      ${affil ? `<p class="affil">${affil}</p>` : ""}
      <ul class="keywords">${kw}</ul>
      <div class="actions">
        ${h.actions?.email ? `<a class="btn btn--primary" href="mailto:${esc(h.actions.email)}">${svg("mail")}${esc(d.ui.email)}</a>` : ""}
        ${h.actions?.cv ? `<a class="btn btn--outline" href="${esc(h.actions.cv)}" target="_blank" rel="noopener">${svg("doc")}${esc(d.ui.cv)}</a>` : ""}
        ${socials}
      </div>
    </div>`;
}

/* ── about + news ─────────────────────────────── */
function renderAbout(d) {
  const a = d.about;
  const thesis = (a.thesis || "").replace(/\{(.+?)\}/g, '<strong>$1</strong>');
  $("about-main").innerHTML = `
    ${thesis ? `<p class="thesis">${thesis}</p>` : ""}
    <div class="about-body">${(a.paragraphs || []).map((p) => `<p>${md(p)}</p>`).join("")}</div>
    ${a.footnote ? `<p class="about-foot">${md(a.footnote)}</p>` : ""}`;

  $("news").innerHTML = `
    <h3>${esc(d.ui.news)}</h3>
    <ul>${(d.news || []).map((n) =>
      `<li><span class="date">${esc(n.date)}</span>${md(n.text)}</li>`).join("")}</ul>`;
}

/* ── experience (roles, newest first) ─────────── */
function renderExperience(d) {
  const x = d.professional?.experience;
  $("experience-intro").innerHTML = md(x?.intro || "");
  $("experience-list").innerHTML = (x?.items || []).map((e) => `
    <article class="card xcard">
      <div class="xcard-head">
        <div>
          <h4>${esc(e.role)}</h4>
          <p class="xorg">${esc(e.org)}${e.place ? ` · ${esc(e.place)}` : ""}</p>
        </div>
        <span class="xdate">${esc(e.date)}</span>
      </div>
      ${e.summary ? `<p class="xsummary">${md(e.summary)}</p>` : ""}
      ${(e.points || []).length ? `<ul>${e.points.map((p) => `<li>${md(p)}</li>`).join("")}</ul>` : ""}
    </article>`).join("");
}

/* ── research ─────────────────────────────────── */
function renderResearch(d) {
  $("research-intro").innerHTML = md(d.professional?.research?.intro || "");
  /* same horizontal card structure as engineering projects */
  $("research-grid").innerHTML = (d.professional?.research?.items || []).map((r, idx) => `
    <article class="card pcard">
      ${r.img ? `<img class="pcard-thumb pcard-thumb--fit" src="${esc(r.img)}" alt="${esc(r.title)}">` : "<div></div>"}
      <div class="pcard-main">
        <div class="badge-row">
          ${r.category ? `<span class="badge badge--accent">${esc(r.category)}</span>` : ""}
        </div>
        <h3>${esc(r.title)}</h3>
        ${r.tagline ? `<p class="prole">${esc(r.tagline)}</p>` : ""}
        ${r.body ? `<p class="detail">${md(r.body)}</p>` : ""}
        ${(r.tags || []).length ? `<div class="tag-row">${r.tags.map((t) =>
          `<span class="tag${t.tone ? ` tag--${t.tone}` : ""}">${esc(t.label)}</span>`).join("")}</div>` : ""}
        <div class="link-row">
          ${r.details ? `<button class="btn btn--sm btn--tint open-modal" data-type="research" data-index="${idx}" aria-label="Read more">${svg("link")}Read More</button>` : ""}
        </div>
      </div>
    </article>`).join("");
}

/* ── projects (replaces publications) ─────────── */
function renderProjects(d) {
  $("projects-note").innerHTML = md(d.professional?.engineering?.intro || d.professional?.engineering?.note || "");
  const LINKS = [
    ["live",   "btn--primary"],
    ["repo",   "btn--tint"],
    ["demo",   "btn--tint"],
    ["writeup","btn--outline"],
  ];
  $("projects-list").innerHTML = (d.professional?.engineering?.items || []).map((p, idx) => `
    <article class="card pcard">
      ${p.comingSoon
        ? `<div class="pcard-thumb pcard-placeholder">${svg("drop")}<span>${esc(soonText(d, p.comingSoon))}</span></div>`
        : p.thumb ? `<img class="pcard-thumb" src="${esc(p.thumb)}" alt="${esc(p.title)}">` : "<div></div>"}
      <div class="pcard-main">
        <div class="badge-row">
          ${p.year ? `<span class="badge badge--accent">${esc(p.kind || "Project")} ${esc(p.year)}</span>` : ""}
          ${p.status ? `<span class="badge badge--status">${esc(d.ui[p.status] || p.status)}</span>` : ""}
        </div>
        <h3>${esc(p.title)}</h3>
        ${p.note ? `<p class="pnote">${svg("info")}<span>${md(p.note)}</span></p>` : ""}
        ${(p.stack || []).length ? `<p class="stack"><span class="lead">${esc(d.ui.stack)}:</span>
          ${p.stack.map(esc).join(" · ")}</p>` : ""}
        ${p.role ? `<p class="prole">${esc(p.role)}</p>` : ""}
        ${p.detail ? `<p class="detail">${md(p.detail)}</p>` : ""}
        <div class="link-row">
          ${LINKS.filter(([k]) => p.links?.[k]).map(([k, cls]) =>
            `<a class="btn ${cls} btn--sm" href="${esc(p.links[k])}"
                target="_blank" rel="noopener">${svg("link")}${esc(d.ui[k])}</a>`).join("")}
          ${p.comingSoon ? soonPill(d, p.comingSoon)
            : p.details ? `<button class="btn btn--sm btn--tint open-modal" data-type="project" data-index="${idx}" aria-label="Read more">${svg("link")}Read More</button>` : ""}
        </div>
      </div>
    </article>`).join("");

  // Attach modal handlers
  attachModalHandlers(d);
}

/* ── modal handlers ──────────────────────────── */
function attachModalHandlers(d) {
  const modal = $("project-modal");
  const overlay = $("modal-overlay");
  const closeBtn = $("modal-close");
  const openBtns = document.querySelectorAll(".open-modal");
  
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
  
  function renderDetails(item) {
    const details = item.details;
    let html = `<h1>${esc(item.title)}</h1>`;
    
    if (details.sections && Array.isArray(details.sections)) {
      details.sections.forEach(s => {
        html += `<h2>${esc(s.title)}</h2>`;
        if (s.paragraphs) {
          s.paragraphs.forEach(para => {
            html += `<p>${md(para)}</p>`;
          });
        }
        /* an image is a path string, or { "src": "...", "caption": "..." } */
        const fig = (img, cap) => {
          const src = typeof img === "string" ? img : img?.src;
          const caption = typeof img === "string" ? cap : img?.caption;
          if (!src) return "";
          return caption
            ? `<figure><img src="${esc(src)}" alt="${esc(caption)}"><figcaption>${md(caption)}</figcaption></figure>`
            : `<img src="${esc(src)}" alt="${esc(s.title)}">`;
        };
        if (s.image) html += fig(s.image, s.caption);
        if (s.images) html += s.images.map((img) => fig(img)).join("");
        if (s.list) {
          html += `<ul>${s.list.map(item => `<li>${md(item)}</li>`).join("")}</ul>`;
        }
      });
    }
    
    return html;
  }
  
  function openModal(type, idx) {
    let item = null;
    
    if (type === "project") {
      item = d.professional?.engineering?.items?.[idx];
    } else if (type === "research") {
      item = d.professional?.research?.items?.[idx];
    }
    
    if (!item?.details) return;
    
    $("modal-body").innerHTML = renderDetails(item);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    // start every project at the top, not where the last one was scrolled to
    modal.querySelector(".modal-content").scrollTop = 0;
    $("modal-body").scrollTop = 0;
  }
  
  openBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const type = btn.getAttribute("data-type") || "project";
      const idx = parseInt(btn.getAttribute("data-index"));
      openModal(type, idx);
    });
  });
  
  closeBtn?.addEventListener("click", closeModal);
  overlay?.addEventListener("click", closeModal);
  
  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

/* ── creative (producer + debunking) ──────────── */
/* Each section may set "comingSoon" ("2027" or true); an item can override it
   with its own "comingSoon", or set "released": true to go live on its own. */
function mediaCarousel(d, id, sec, kind) {
  const items = sec?.carousel || [];
  if (!items.length) return;
  const isPod = kind === "podcast";
  $(id).innerHTML = `
    <div class="carousel-track">
      ${items.map((it) => {
        const soon = it.released ? null : (it.comingSoon ?? sec.comingSoon);
        const meta = !soon && isPod ? [it.date, it.duration].filter(Boolean).join(" · ") : "";
        const media = soon
          ? `<div class="carousel-placeholder">${svg(isPod ? "mic" : "youtube")}
               <span>${esc(soonText(d, soon))}</span></div>`
          : `<img src="${esc(it.image)}" alt="${esc(it.title)}" loading="lazy">
             <div class="play-overlay">
               <a class="play-btn" href="${esc(it.url)}" target="_blank" rel="noopener"
                  aria-label="${isPod ? "Play episode" : "Play video"}">
                 <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
               </a>
             </div>`;
        const action = soon ? soonPill(d, soon)
          : `<a href="${esc(it.url)}" target="_blank" rel="noopener" class="btn btn--sm btn--primary">
               ${svg("link")}${isPod ? "Listen" : "Watch"}</a>`;
        return `
        <article class="carousel-item is-${isPod ? "podcast" : "video"}">
          <div class="carousel-item-image">${media}</div>
          <div class="carousel-item-content">
            ${meta ? `<div class="carousel-item-meta">${esc(meta)}</div>` : ""}
            <h3 class="carousel-item-title">${esc(it.title)}</h3>
            <p class="carousel-item-description">${md(it.description)}</p>
            <div class="carousel-item-actions">${action}</div>
          </div>
        </article>`;
      }).join("")}
    </div>
    <button class="carousel-nav carousel-prev" aria-label="Previous">${svg("chevLeft")}</button>
    <button class="carousel-nav carousel-next" aria-label="Next">${svg("chevRight")}</button>
    <div class="carousel-dots"></div>`;
}

function renderCreative(d) {
  mediaCarousel(d, "producer-carousel", d.creative?.producer, "podcast");
  mediaCarousel(d, "debunking-carousel", d.creative?.debunking, "video");
}

/* ── outreach (initiatives + community) ──────── */
/* All programs share one photo carousel (each photo is captioned with its
   program); the programs themselves are listed as compact cards below it. */
function renderOutreach(d) {
  // "I Produce Initiatives" subsection is commented out in index.html for now
  const items = d.outreach?.community?.items || [];
  const photos = items.flatMap((it) => (it.imageCarousel || []).map((p) => ({
    ...p, caption: p.caption || it.title, alt: p.alt || `${it.title} photo` })));
  const nav = photos.length > 1 ? `
      <button class="carousel-nav carousel-prev" aria-label="Previous photo">${svg("chevLeft")}</button>
      <button class="carousel-nav carousel-next" aria-label="Next photo">${svg("chevRight")}</button>
      <div class="carousel-dots"></div>` : "";
  const carousel = photos.length ? `
    <div class="carousel outreach-carousel" data-autoplay="true" data-interval="5000">
      <div class="carousel-track">
        ${photos.map((p) => `
          <div class="carousel-item is-image">
            <img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy">
            <div class="carousel-item-caption">${md(p.caption)}</div>
          </div>`).join("")}
      </div>
      ${nav}
    </div>` : "";
  $("community-list").innerHTML = `${carousel}
    <div class="outreach-programs">${items.map((it) => `
      <article class="card tcard">
        <div><h4>${esc(it.title)}</h4><p>${md(it.body)}</p></div>
        <div class="meta">${esc(it.meta)}</div>
      </article>`).join("")}
    </div>`;
}

/* ── contact + footer ─────────────────────────── */
function renderContact(d) {
  const c = d.contact;
  $("contact-grid").innerHTML = `
    <div class="contact-rows">
      <div class="crow">${svg("mail")}
        <div><p class="label">${esc(d.ui.email)}</p>
            <p class="val"><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p></div>
      </div>
      ${(c.address || []).length ? `<div class="crow">${svg("pin")}
        <div><p class="label">${esc(d.ui.address)}</p>
          <p class="val">${c.address.map(esc).join("<br>")}</p></div>
      </div>` : ""}
    </div>
    <div class="connect">
      <h3>${esc(c.blurbTitle)}</h3>
      <p>${md(c.blurb)}</p>
    </div>`;

  const socials = socialLinks(d.hero.socials);

  $("footer").innerHTML = `
    <div class="socials">${socials}</div>
    <p class="copy">© ${new Date().getFullYear()} ${esc(d.meta.name)}</p>
    <p class="updated">${esc(d.ui.lastUpdated)}: ${esc(d.meta.lastUpdated)}</p>`;
}

/* ── orchestrator ─────────────────────────────── */
export function renderAll(d) {
  renderHero(d);
  renderAbout(d);
  renderExperience(d);
  renderResearch(d);
  renderProjects(d);
  renderCreative(d);
  renderOutreach(d);
  renderContact(d);
  document.title = `${d.meta.name} — ${d.meta.role}`;
}
