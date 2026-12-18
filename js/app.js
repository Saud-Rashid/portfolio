/**
 * ============================================================================
 * PORTFOLIO RENDERING ENGINE
 * ============================================================================
 * Reads `window.PORTFOLIO_DATA` from `data/portfolio.js` and dynamically builds
 * the navigation bar, all enabled built-in sections, custom future sections,
 * interactive category filters, full-screen lightbox, and ambient starfield.
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Check data/portfolio.js.");
    return;
  }

  /* ---------- Utilities ---------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function esc(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ICONS = {
    code: "{ }",
    globe: "◎",
    cpu: "◈",
    camera: "◐",
    wrench: "⚒",
    chip: "⌘",
  };

  const SECTION_THEME_FALLBACKS = {
    hero: "cosmos",
    about: "horizon",
    skills: "circuit",
    projects: "nebula",
    experience: "emerald",
    astrophotography: "deepsky",
    achievements: "solar",
    contact: "aurora",
  };

  const CUSTOM_THEME_ROTATION = ["nebula", "circuit", "emerald", "solar", "aurora", "horizon"];

  function getSectionTheme(key) {
    if (key === "hero") return data.hero?.bgTheme || SECTION_THEME_FALLBACKS.hero;
    return data.sections?.[key]?.bgTheme || SECTION_THEME_FALLBACKS[key] || "cosmos";
  }

  function scrollToTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  /* ---------- Theme & Meta ---------- */
  function initMetaAndTheme() {
    if (data.meta?.siteTitle) document.title = data.meta.siteTitle;
    const descMeta = $('meta[name="description"]');
    if (descMeta && data.meta?.description) {
      descMeta.setAttribute("content", data.meta.description);
    }

    const brand = $("#nav-brand");
    if (brand && data.meta?.brandName) brand.textContent = data.meta.brandName;

    const footerNote = $("#footer-note");
    if (footerNote) footerNote.textContent = data.meta?.footerNote || "";

    const footerBrand = $("#footer-brand");
    if (footerBrand && data.hero?.name) footerBrand.textContent = data.hero.name;

    const footerYear = $("#footer-year");
    if (footerYear) footerYear.textContent = `© ${new Date().getFullYear()}`;

    const saved = localStorage.getItem("portfolio-theme");
    const theme = saved || data.meta?.defaultTheme || "dark";
    applyTheme(theme);

    $("#theme-toggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = $("#theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
  }

  /* ---------- Navigation ---------- */
  function getActiveNavItems() {
    const items = [];
    const builtInOrder = [
      "about",
      "skills",
      "projects",
      "experience",
      "astrophotography",
      "achievements",
    ];

    builtInOrder.forEach((key) => {
      const cfg = data.sections?.[key];
      if (cfg?.enabled !== false && data[key]) {
        items.push({ id: key, label: cfg?.navLabel || key });
      }
    });

    (data.customSections || []).forEach((sec) => {
      if (sec.enabled) {
        items.push({ id: sec.id, label: sec.navLabel || sec.title });
      }
    });

    if (data.sections?.contact?.enabled !== false && data.contact) {
      items.push({ id: "contact", label: data.sections?.contact?.navLabel || "Contact" });
    }

    return items;
  }

  function renderNavigation() {
    const navItems = getActiveNavItems();
    const html = navItems
      .map((item) => `<a class="nav-link" href="#${esc(item.id)}">${esc(item.label)}</a>`)
      .join("");

    const navEl = $("#nav-links");
    const drawerEl = $("#mobile-drawer");
    if (navEl) navEl.innerHTML = html;
    if (drawerEl) drawerEl.innerHTML = html;

    const menuBtn = $("#mobile-menu-btn");
    menuBtn?.addEventListener("click", () => {
      const isOpen = !drawerEl.hidden;
      drawerEl.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    drawerEl?.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        drawerEl.hidden = true;
        menuBtn?.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    const h = data.hero;
    if (!h) return;

    const rolesHtml = (h.roles || [])
      .map((role) => `<span class="role-chip">${esc(role)}</span>`)
      .join("");

    const highlightsHtml = (h.highlights || [])
      .map(
        (item) => `
          <div class="highlight-box">
            <strong>${esc(item.value)}</strong>
            <span>${esc(item.label)}</span>
          </div>
        `
      )
      .join("");

    const heroEl = $("#hero");
    heroEl.setAttribute("data-bg-theme", getSectionTheme("hero"));
    heroEl.innerHTML = `
      <div class="container hero-grid">
        <div>
          ${
            h.statusBadge
              ? `<div class="status-pill"><span class="status-dot"></span><span>${esc(h.statusBadge)}</span></div>`
              : ""
          }
          <p class="hero-greeting">${esc(h.greeting)}</p>
          <h1 class="hero-name">${esc(h.name)}</h1>
          <div class="hero-roles">${rolesHtml}</div>
          <p class="hero-summary">${esc(h.summary)}</p>
          <div class="hero-ctas">
            ${
              h.ctaPrimary
                ? `<a class="btn btn-primary" href="${esc(h.ctaPrimary.href)}">${esc(h.ctaPrimary.label)} →</a>`
                : ""
            }
            ${
              h.ctaSecondary
                ? `<a class="btn btn-secondary" href="${esc(h.ctaSecondary.href)}">${esc(h.ctaSecondary.label)}</a>`
                : ""
            }
          </div>
          <div class="hero-highlights">${highlightsHtml}</div>
        </div>

        <div class="portrait-card">
          <div class="portrait-inner">
            <img src="${esc(h.portrait?.src)}" alt="${esc(h.portrait?.alt || h.name)}" />
          </div>
          <div class="portrait-caption">
            <span>${esc(h.portrait?.caption || "")}</span>
            <span>✦ CSE · AI · Astro</span>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- Section Header Helper ---------- */
  function sectionHeader(eyebrow, title, subtitle) {
    return `
      <div class="section-header reveal">
        ${eyebrow ? `<div class="eyebrow">${esc(eyebrow)}</div>` : ""}
        <h2 class="section-title">${esc(title)}</h2>
        ${subtitle ? `<p class="section-subtitle">${esc(subtitle)}</p>` : ""}
      </div>
    `;
  }

  /* ---------- Built-In Sections ---------- */
  function renderAbout() {
    const a = data.about;
    if (!a || data.sections?.about?.enabled === false) return "";

    const paragraphs = (a.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("");
    const facts = (a.facts || [])
      .map(
        (f) => `
          <div class="fact-item">
            <span>${esc(f.label)}</span>
            <strong>${esc(f.value)}</strong>
          </div>
        `
      )
      .join("");

    return `
      <section class="section" id="about" data-bg-theme="${esc(getSectionTheme("about"))}">
        <div class="container">
          ${sectionHeader(a.eyebrow, a.title)}
          <div class="about-grid">
            <div class="card about-text reveal">${paragraphs}</div>
            <aside class="card fact-list reveal">${facts}</aside>
          </div>
        </div>
      </section>
    `;
  }

  function renderSkills() {
    const s = data.skills;
    if (!s || data.sections?.skills?.enabled === false) return "";

    const groupsHtml = (s.groups || [])
      .map(
        (g) => `
          <article class="card skill-card reveal">
            <div class="skill-card-head">
              <span class="skill-icon" aria-hidden="true">${esc(ICONS[g.icon] || "✦")}</span>
              <h3>${esc(g.title)}</h3>
            </div>
            <div class="tag-row">
              ${(g.items || []).map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");

    return `
      <section class="section" id="skills" data-bg-theme="${esc(getSectionTheme("skills"))}">
        <div class="container">
          ${sectionHeader(s.eyebrow, s.title, s.subtitle)}
          <div class="grid-3">${groupsHtml}</div>
        </div>
      </section>
    `;
  }

  function renderProjects() {
    const p = data.projects;
    if (!p || data.sections?.projects?.enabled === false) return "";

    const categories = p.categories?.length ? p.categories : ["All"];
    const filterHtml = categories
      .map(
        (cat, idx) => `
          <button type="button" class="filter-btn ${idx === 0 ? "active" : ""}" data-project-filter="${esc(cat)}">
            ${esc(cat)}
          </button>
        `
      )
      .join("");

    return `
      <section class="section" id="projects" data-bg-theme="${esc(getSectionTheme("projects"))}">
        <div class="container">
          ${sectionHeader(p.eyebrow, p.title, p.subtitle)}
          <div class="filter-bar" role="tablist" aria-label="Filter projects">${filterHtml}</div>
          <div class="projects-grid" id="projects-grid"></div>
        </div>
      </section>
    `;
  }

  function populateProjects(category = "All") {
    const grid = $("#projects-grid");
    const items = data.projects?.items || [];
    if (!grid) return;

    const filtered =
      category === "All" ? items : items.filter((item) => item.category === category);

    grid.innerHTML = filtered
      .map((proj) => {
        const bullets = (proj.highlights || [])
          .map((b) => `<li>${esc(b)}</li>`)
          .join("");
        const tags = (proj.tech || [])
          .map((t) => `<span class="tag">${esc(t)}</span>`)
          .join("");

        const links = [];
        if (proj.links?.github) {
          links.push(
            `<a class="text-link" href="${esc(proj.links.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
          );
        }
        if (proj.links?.live) {
          links.push(
            `<a class="text-link" href="${esc(proj.links.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
          );
        }

        return `
          <article class="card project-card reveal visible">
            <div>
              <div class="project-top">
                <div>
                  <h3 class="project-title">${esc(proj.title)}</h3>
                  <p class="project-role">${esc(proj.role)}</p>
                </div>
                ${
                  proj.status
                    ? `<span class="badge ${proj.featured ? "amber" : ""}">${esc(proj.status)}</span>`
                    : ""
                }
              </div>
              <p class="project-summary">${esc(proj.summary)}</p>
              ${bullets ? `<ul class="bullet-list">${bullets}</ul>` : ""}
              <div class="tag-row">${tags}</div>
            </div>
            ${links.length ? `<div class="project-links">${links.join("")}</div>` : ""}
          </article>
        `;
      })
      .join("");
  }

  function renderExperience() {
    const ex = data.experience;
    if (!ex || data.sections?.experience?.enabled === false) return "";

    const itemsHtml = (ex.items || [])
      .map(
        (item) => `
          <article class="card reveal">
            <div class="exp-head">
              <div>
                <h3 class="exp-role">${esc(item.role)}</h3>
                <div class="exp-org">${esc(item.organization)}</div>
              </div>
              <div class="exp-period">${esc(item.period)}</div>
            </div>
            <ul class="bullet-list">
              ${(item.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}
            </ul>
            ${
              item.tags?.length
                ? `<div class="tag-row">${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`
                : ""
            }
          </article>
        `
      )
      .join("");

    return `
      <section class="section" id="experience" data-bg-theme="${esc(getSectionTheme("experience"))}">
        <div class="container">
          ${sectionHeader(ex.eyebrow, ex.title, ex.subtitle)}
          <div class="timeline">${itemsHtml}</div>
        </div>
      </section>
    `;
  }

  /* ---------- Astrophotography ---------- */
  let activeGalleryItems = [];
  let lightboxIndex = 0;

  function renderAstrophotography() {
    const astro = data.astrophotography;
    if (!astro || data.sections?.astrophotography?.enabled === false) return "";

    const categories = astro.categories?.length ? astro.categories : ["All"];
    const filterHtml = categories
      .map(
        (cat, idx) => `
          <button type="button" class="filter-btn ${idx === 0 ? "active" : ""}" data-astro-filter="${esc(cat)}">
            ${esc(cat)}
          </button>
        `
      )
      .join("");

    return `
      <section class="section" id="astrophotography" data-bg-theme="${esc(getSectionTheme("astrophotography"))}">
        <div class="container">
          ${sectionHeader(astro.eyebrow, astro.title, astro.subtitle)}
          <div class="filter-bar" role="tablist" aria-label="Filter astrophotography">${filterHtml}</div>
          <div class="astro-grid" id="astro-grid"></div>
        </div>
      </section>
    `;
  }

  function populateAstrophotography(category = "All") {
    const grid = $("#astro-grid");
    const items = data.astrophotography?.items || [];
    if (!grid) return;

    const filtered =
      category === "All" ? items : items.filter((item) => item.category === category);

    grid.innerHTML = filtered
      .map((shot, idx) => {
        const s = shot.settings || {};
        const exifChips = [s.focalLength, s.aperture, s.shutter, s.iso]
          .filter(Boolean)
          .map((val) => `<span class="exif-chip">${esc(val)}</span>`)
          .join("");

        return `
          <article class="card astro-card reveal visible" tabindex="0" role="button" data-astro-index="${idx}" data-astro-category="${esc(category)}">
            <div class="astro-thumb-wrap">
              <img src="${esc(shot.image)}" alt="${esc(shot.title)}" loading="lazy" />
              ${shot.isSample ? `<span class="astro-sample-tag">Sample Slot</span>` : ""}
            </div>
            <div class="astro-body">
              <div class="astro-meta-row">
                <span>${esc(shot.category)}</span>
                <span>${esc(shot.date || "")}</span>
              </div>
              <h3 class="astro-title">${esc(shot.title)}</h3>
              <p class="astro-story">${esc(shot.story || "")}</p>
              <div class="exif-strip">${exifChips}</div>
            </div>
          </article>
        `;
      })
      .join("");

    $$(".astro-card", grid).forEach((card) => {
      const open = () => {
        const idx = Number(card.getAttribute("data-astro-index")) || 0;
        openLightbox(filtered, idx);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ---------- Achievements & Education ---------- */
  function renderAchievements() {
    const ach = data.achievements;
    if (!ach || data.sections?.achievements?.enabled === false) return "";

    const edu = ach.education;
    const eduHtml = edu
      ? `
        <div class="card edu-banner reveal">
          <span class="badge amber">Education</span>
          <h3>${esc(edu.degree)} — ${esc(edu.institution)}</h3>
          <p class="achievement-place">${esc(edu.period)} · ${esc(edu.location)}</p>
          ${edu.note ? `<p class="project-summary" style="margin-bottom:0">${esc(edu.note)}</p>` : ""}
        </div>
      `
      : "";

    const cardsHtml = (ach.items || [])
      .map(
        (item) => `
          <article class="card achievement-card reveal">
            <span class="badge">${esc(item.badge)}</span>
            <h3>${esc(item.title)}</h3>
            <p class="achievement-place">${esc(item.place)}</p>
            <p class="project-summary" style="margin-bottom:0">${esc(item.detail)}</p>
          </article>
        `
      )
      .join("");

    return `
      <section class="section" id="achievements" data-bg-theme="${esc(getSectionTheme("achievements"))}">
        <div class="container">
          ${sectionHeader(ach.eyebrow, ach.title)}
          ${eduHtml}
          <div class="grid-2">${cardsHtml}</div>
        </div>
      </section>
    `;
  }

  /* ---------- Extensible Custom Sections ---------- */
  function renderCustomSections() {
    const list = (data.customSections || []).filter((s) => s.enabled);
    if (!list.length) return "";

    return list
      .map((sec, secIdx) => {
        let body = "";
        const items = sec.items || [];
        const themeName =
          sec.bgTheme || CUSTOM_THEME_ROTATION[secIdx % CUSTOM_THEME_ROTATION.length];

        if (sec.layout === "gallery") {
          body = `
            <div class="astro-grid">
              ${items
                .map(
                  (item, idx) => `
                    <article class="card astro-card reveal custom-gallery-item" tabindex="0" role="button" data-custom-sec="${esc(sec.id)}" data-custom-idx="${idx}">
                      <div class="astro-thumb-wrap">
                        <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
                      </div>
                      <div class="astro-body">
                        <div class="astro-meta-row">
                          <span>${esc(item.category || sec.navLabel || "")}</span>
                          <span>${esc(item.date || "")}</span>
                        </div>
                        <h3 class="astro-title">${esc(item.title)}</h3>
                        <p class="astro-story">${esc(item.story || item.description || "")}</p>
                      </div>
                    </article>
                  `
                )
                .join("")}
            </div>
          `;
        } else if (sec.layout === "list") {
          body = `
            <div class="custom-list">
              ${items
                .map(
                  (item) => `
                    <article class="card custom-list-item reveal">
                      <div>
                        <h3 class="exp-role" style="margin-bottom:0.25rem">${esc(item.title)}</h3>
                        ${item.description ? `<p class="project-summary" style="margin-bottom:0">${esc(item.description)}</p>` : ""}
                      </div>
                      ${item.meta ? `<span class="badge">${esc(item.meta)}</span>` : ""}
                    </article>
                  `
                )
                .join("")}
            </div>
          `;
        } else if (sec.layout === "richtext") {
          body = `
            <div class="card about-text reveal">
              ${(sec.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
              ${
                sec.linkUrl
                  ? `<div style="margin-top:1rem"><a class="text-link" href="${esc(sec.linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(sec.linkLabel || "Learn more")} ↗</a></div>`
                  : ""
              }
            </div>
          `;
        } else {
          // Default: "cards"
          body = `
            <div class="grid-2">
              ${items
                .map(
                  (item) => `
                    <article class="card reveal">
                      ${item.badge ? `<span class="badge amber">${esc(item.badge)}</span>` : ""}
                      <h3 class="project-title" style="margin-top:0.65rem">${esc(item.title)}</h3>
                      ${item.description ? `<p class="project-summary">${esc(item.description)}</p>` : ""}
                      ${
                        item.tags?.length
                          ? `<div class="tag-row">${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`
                          : ""
                      }
                      ${
                        item.linkUrl && item.linkUrl !== "#"
                          ? `<div class="project-links"><a class="text-link" href="${esc(item.linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.linkLabel || "View")} ↗</a></div>`
                          : ""
                      }
                    </article>
                  `
                )
                .join("")}
            </div>
          `;
        }

        return `
          <section class="section" id="${esc(sec.id)}" data-bg-theme="${esc(themeName)}">
            <div class="container">
              ${sectionHeader(sec.eyebrow, sec.title, sec.subtitle)}
              ${body}
            </div>
          </section>
        `;
      })
      .join("");
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const c = data.contact;
    if (!c || data.sections?.contact?.enabled === false) return "";

    const socialsHtml = (c.socials || [])
      .map(
        (s) => `
          <a class="social-item" href="${esc(s.url)}" ${s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            <div>
              <small>${esc(s.label)}</small>
              <strong>${esc(s.handle)}</strong>
            </div>
            <span aria-hidden="true">↗</span>
          </a>
        `
      )
      .join("");

    return `
      <section class="section" id="contact" data-bg-theme="${esc(getSectionTheme("contact"))}">
        <div class="container">
          ${sectionHeader(c.eyebrow, c.title, c.subtitle)}
          <div class="contact-grid">
            <div class="card reveal">
              <div class="fact-list">
                <div class="fact-item">
                  <span>Email</span>
                  <strong>${esc(c.email)}</strong>
                </div>
                <div class="fact-item">
                  <span>Phone</span>
                  <strong>${esc(c.phone)}</strong>
                </div>
                <div class="fact-item">
                  <span>Location</span>
                  <strong>${esc(c.location)}</strong>
                </div>
              </div>
              <div class="contact-actions">
                <a class="btn btn-primary" href="mailto:${esc(c.email)}">Send Email</a>
                <button type="button" class="btn btn-secondary" id="copy-email-btn">Copy Email</button>
                <button type="button" class="btn btn-secondary" id="copy-phone-btn">Copy Phone</button>
              </div>
            </div>
            <div class="card social-list reveal">${socialsHtml}</div>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(items, index) {
    if (!items || !items.length) return;
    activeGalleryItems = items;
    lightboxIndex = (index + items.length) % items.length;
    updateLightboxContent();
    $("#lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    $("#lightbox-close")?.focus();
  }

  function closeLightbox() {
    $("#lightbox").hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    const item = activeGalleryItems[lightboxIndex];
    if (!item) return;

    const img = $("#lightbox-img");
    img.src = item.image;
    img.alt = item.title;

    $("#lightbox-category").textContent = item.category || "Gallery";
    $("#lightbox-title").textContent = item.title || "";
    $("#lightbox-story").textContent = item.story || item.description || "";

    const specs = [];
    if (item.date) specs.push(["Date", item.date]);
    if (item.location) specs.push(["Location", item.location]);
    if (item.gear) specs.push(["Gear", item.gear]);
    if (item.settings?.focalLength) specs.push(["Focal Length", item.settings.focalLength]);
    if (item.settings?.aperture) specs.push(["Aperture", item.settings.aperture]);
    if (item.settings?.shutter) specs.push(["Exposure", item.settings.shutter]);
    if (item.settings?.iso) specs.push(["ISO", item.settings.iso]);

    $("#lightbox-specs").innerHTML = specs
      .map(
        ([label, val]) => `
          <div class="spec-row">
            <span>${esc(label)}</span>
            <strong>${esc(val)}</strong>
          </div>
        `
      )
      .join("");
  }

  function bindLightboxEvents() {
    $$("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));
    $("#lightbox-close")?.addEventListener("click", closeLightbox);
    $("#lightbox-prev")?.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex - 1 + activeGalleryItems.length) % activeGalleryItems.length;
      updateLightboxContent();
    });
    $("#lightbox-next")?.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex + 1) % activeGalleryItems.length;
      updateLightboxContent();
    });

    document.addEventListener("keydown", (e) => {
      if ($("#lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        lightboxIndex = (lightboxIndex - 1 + activeGalleryItems.length) % activeGalleryItems.length;
        updateLightboxContent();
      }
      if (e.key === "ArrowRight") {
        lightboxIndex = (lightboxIndex + 1) % activeGalleryItems.length;
        updateLightboxContent();
      }
    });
  }

  /* ---------- Interactive Bindings & Observers ---------- */
  let activeBgTheme = getSectionTheme("hero");

  function bindInteractiveHandlers() {
    $$('a[href="#top"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        scrollToTop();
      });
    });

    const scrollFab = $("#scroll-top-fab");
    if (scrollFab) {
      scrollFab.addEventListener("click", scrollToTop);
      const syncFabVisibility = () => {
        scrollFab.classList.toggle("visible", window.scrollY > 380);
      };
      syncFabVisibility();
      window.addEventListener("scroll", syncFabVisibility, { passive: true });
    }

    $$("[data-project-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-project-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        populateProjects(btn.getAttribute("data-project-filter"));
      });
    });

    $$("[data-astro-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-astro-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        populateAstrophotography(btn.getAttribute("data-astro-filter"));
      });
    });

    $$(".custom-gallery-item").forEach((card) => {
      card.addEventListener("click", () => {
        const secId = card.getAttribute("data-custom-sec");
        const idx = Number(card.getAttribute("data-custom-idx")) || 0;
        const sec = (data.customSections || []).find((s) => s.id === secId);
        if (sec?.items?.length) openLightbox(sec.items, idx);
      });
    });

    $("#copy-email-btn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(data.contact.email);
      showToast(`Copied email: ${data.contact.email}`);
    });

    $("#copy-phone-btn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(data.contact.phone);
      showToast(`Copied phone: ${data.contact.phone}`);
    });
  }

  function initObservers() {
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach((el) => revealObs.observe(el));

      const sections = $$("main section[id]");
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            const theme = entry.target.getAttribute("data-bg-theme");
            if (theme) activeBgTheme = theme;
            $$(".nav-link").forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObs.observe(sec));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }
  }

  /* ---------- Live Morphing Cosmic Canvas ---------- */
  const LIVE_PALETTES = {
    cosmos: [245, 158, 11],
    horizon: [96, 165, 250],
    circuit: [34, 211, 238],
    nebula: [167, 139, 250],
    emerald: [52, 211, 153],
    deepsky: [244, 114, 182],
    solar: [251, 191, 36],
    aurora: [56, 189, 248],
  };

  function initStarfield() {
    const mode = data.meta?.liveBackground || (data.meta?.enableStarfield ? "cosmic" : "off");
    if (mode === "off" || !data.meta?.enableStarfield) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = $("#starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let stars = [];
    let meteors = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let currentRgb = [...(LIVE_PALETTES[activeBgTheme] || LIVE_PALETTES.cosmos)];
    let tick = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(130, Math.floor((width * height) / 11500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.14 - 0.04,
        r: Math.random() * 1.6 + 0.35,
        alpha: Math.random() * 0.65 + 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.018 + 0.006,
      }));
    }

    function spawnMeteor() {
      if (mode !== "cosmic" || meteors.length >= 2) return;
      meteors.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * height * 0.35,
        vx: 7 + Math.random() * 4,
        vy: 3.5 + Math.random() * 2.5,
        life: 0,
        maxLife: 42 + Math.random() * 20,
      });
    }

    window.addEventListener(
      "mousemove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      },
      { passive: true }
    );
    window.addEventListener("mouseleave", () => {
      pointer.active = false;
    });

    function draw() {
      tick += 1;
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const baseColor = isLight ? "15, 23, 42" : "241, 245, 249";

      // Smoothly interpolate live accent color toward the visible section's theme
      const targetRgb = LIVE_PALETTES[activeBgTheme] || LIVE_PALETTES.cosmos;
      for (let i = 0; i < 3; i++) {
        currentRgb[i] += (targetRgb[i] - currentRgb[i]) * 0.035;
      }
      const rgbStr = `${Math.round(currentRgb[0])}, ${Math.round(currentRgb[1])}, ${Math.round(currentRgb[2])}`;

      // Drifting ambient live nebula orbs on canvas
      if (mode === "cosmic") {
        const orbX = width * (0.5 + 0.25 * Math.sin(tick * 0.003));
        const orbY = height * (0.4 + 0.2 * Math.cos(tick * 0.0025));
        const grad = ctx.createRadialGradient(orbX, orbY, 0, orbX, orbY, Math.max(width, height) * 0.45);
        grad.addColorStop(0, `rgba(${rgbStr}, ${isLight ? 0.09 : 0.12})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Move & render stars
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        if (s.y > height + 10) s.y = -10;

        s.phase += s.speed;
        const opacity = s.alpha * (0.65 + 0.35 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(${baseColor}, ${opacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle interactive constellation link near pointer
        if (mode === "cosmic" && pointer.active) {
          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000) {
            const lineAlpha = (1 - Math.sqrt(distSq) / 134) * (isLight ? 0.22 : 0.28);
            ctx.strokeStyle = `rgba(${rgbStr}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Occasional shooting stars in cosmic mode
      if (mode === "cosmic") {
        if (Math.random() < 0.008) spawnMeteor();
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;
          const progress = m.life / m.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const tailX = m.x - m.vx * 6;
          const tailY = m.y - m.vy * 6;
          const mGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          mGrad.addColorStop(0, `rgba(${rgbStr}, ${(0.85 * fade).toFixed(3)})`);
          mGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.strokeStyle = mGrad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          if (m.life >= m.maxLife) meteors.splice(i, 1);
        }
      }

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  /* ---------- Boot ---------- */
  function init() {
    initMetaAndTheme();
    renderNavigation();
    renderHero();

    const root = $("#sections-root");
    root.innerHTML = [
      renderAbout(),
      renderSkills(),
      renderProjects(),
      renderExperience(),
      renderAstrophotography(),
      renderAchievements(),
      renderCustomSections(),
      renderContact(),
    ].join("");

    populateProjects("All");
    populateAstrophotography("All");
    bindLightboxEvents();
    bindInteractiveHandlers();
    initObservers();
    initStarfield();
  }

  init();
})();
