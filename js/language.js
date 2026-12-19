/* ==========================================================================
   THE FORMULA | التركيبة — Strict Bilingual Engine (AR default / EN)
   Handles 100% of static & dynamic DOM rendering with RTL/LTR mirroring
   ========================================================================== */

window.FormulaLang = (function () {
  let currentLang = "ar";

  function getLang() {
    return currentLang;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyStaticStrings(t) {
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    const langBtn = document.getElementById("btn-lang-toggle");
    if (langBtn) langBtn.setAttribute("aria-label", t.langSwitchAria);

    const prevBtn = document.getElementById("btn-prev-section");
    if (prevBtn) prevBtn.setAttribute("aria-label", t.prevBtn);

    const nextBtn = document.getElementById("btn-next-section");
    if (nextBtn) nextBtn.setAttribute("aria-label", t.nextBtn);

    const fsBtn = document.getElementById("btn-fullscreen");
    if (fsBtn) {
      fsBtn.setAttribute("aria-label", t.fullscreenLabel);
      fsBtn.setAttribute("title", t.fullscreenLabel);
    }

    const menuBtn = document.getElementById("btn-mobile-menu");
    if (menuBtn) menuBtn.setAttribute("aria-label", t.menuLabel);

    const lbClose = document.getElementById("lightbox-close");
    if (lbClose) lbClose.setAttribute("aria-label", t.closeLabel);
  }

  function renderDynamicSections(lang, t) {
    const data = window.FORMULA_DATA;

    // Section 01: Pillars
    const s01Grid = document.getElementById("s01-pillars-grid");
    if (s01Grid) {
      s01Grid.innerHTML = t.s01Pillars
        .map(
          (p) => `
          <div class="pillar-card">
            <div class="pillar-index">${escapeHtml(p.num)}</div>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.body)}</p>
          </div>`
        )
        .join("");
    }

    // Section 02: Equation
    const s02Grid = document.getElementById("s02-equation-grid");
    if (s02Grid) {
      s02Grid.innerHTML = t.s02Nodes
        .map(
          (n, idx) => `
          <div class="eq-node ${idx === 4 ? "eq-node-highlight" : ""}">
            <div class="eq-symbol">${escapeHtml(n.sym)}</div>
            <h4>${escapeHtml(n.title)}</h4>
            <p>${escapeHtml(n.desc)}</p>
          </div>`
        )
        .join("");
    }

    // Section 03: Presenter Metrics & Detail Cards
    const s03Metrics = document.getElementById("s03-metrics-row");
    if (s03Metrics) {
      s03Metrics.innerHTML = t.s03Metrics
        .map(
          (m) => `
          <div class="metric-box">
            <div class="metric-val">${escapeHtml(m.val)}</div>
            <div class="metric-lbl">${escapeHtml(m.lbl)}</div>
          </div>`
        )
        .join("");
    }

    const s03Cards = document.getElementById("s03-cards-grid");
    if (s03Cards) {
      s03Cards.innerHTML = t.s03Cards
        .map(
          (c) => `
          <div class="presenter-detail-card">
            <h4>${escapeHtml(c.title)}</h4>
            <p>${escapeHtml(c.body)}</p>
          </div>`
        )
        .join("");
    }

    // Section 04: Studio 10 Deliverables Portfolio
    const studioGrid = document.getElementById("studio-deliverables-grid");
    if (studioGrid) {
      studioGrid.innerHTML = data.studioDeliverables
        .map(
          (d) => `
          <article class="studio-board-card">
            <div class="media-frame" data-lightbox-src="${escapeHtml(d.image)}" data-lightbox-caption="${escapeHtml(d.title[lang] + " — " + d.desc[lang])}">
              <img src="${escapeHtml(d.image)}" alt="${escapeHtml(d.title[lang])}" loading="lazy">
              <span class="media-zoom-hint">${escapeHtml(t.zoomHint)}</span>
            </div>
            <div class="studio-board-meta">
              <span class="badge" style="margin-bottom: 0.45rem; font-size: 0.7rem;">${escapeHtml(d.num)}</span>
              <h4>${escapeHtml(d.title[lang])}</h4>
              <p>${escapeHtml(d.desc[lang])}</p>
            </div>
          </article>`
        )
        .join("");
    }

    // Section 05: Timeline Flow
    const s05Flow = document.getElementById("s05-timeline-flow");
    if (s05Flow) {
      s05Flow.innerHTML = t.s05Steps
        .map(
          (s) => `
          <div class="timeline-step">
            <div class="timeline-step-num">${escapeHtml(s.num)}</div>
            <span class="step-duration">${escapeHtml(s.dur)}</span>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.body)}</p>
          </div>`
        )
        .join("");
    }

    // Section 06: Recurring Segments
    const s06Grid = document.getElementById("s06-segments-grid");
    if (s06Grid) {
      s06Grid.innerHTML = t.s06Segments
        .map(
          (s) => `
          <div class="segment-card">
            <span class="segment-tag">${escapeHtml(s.tag)}</span>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.body)}</p>
          </div>`
        )
        .join("");
    }

    // Section 08: Palette & Pillars
    const s08Palette = document.getElementById("s08-palette-grid");
    if (s08Palette) {
      s08Palette.innerHTML = t.s08Palette
        .map(
          (sw) => `
          <div class="swatch-card">
            <div class="swatch-color" style="background: ${escapeHtml(sw.hex)};"></div>
            <div class="swatch-meta">
              <strong>${escapeHtml(sw.name)}</strong>
              <span>${escapeHtml(sw.hex)}</span>
              <p style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 0.3rem;">${escapeHtml(sw.role)}</p>
            </div>
          </div>`
        )
        .join("");
    }

    const s08Pillars = document.getElementById("s08-pillars-grid");
    if (s08Pillars) {
      s08Pillars.innerHTML = t.s08Pillars
        .map(
          (p) => `
          <div class="info-card">
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.body)}</p>
          </div>`
        )
        .join("");
    }

    // Helper for simple info card grids (Sections 09, 10, 12, 13, 14)
    function fillInfoCards(elId, items, highlightFirst) {
      const container = document.getElementById(elId);
      if (!container) return;
      container.innerHTML = items
        .map(
          (item, i) => `
          <div class="info-card ${highlightFirst && i === 0 ? "info-card-accent" : ""}">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </div>`
        )
        .join("");
    }

    fillInfoCards("s09-cards-grid", t.s09Cards, false);
    fillInfoCards("s10-cards-grid", t.s10Cards, false);
    fillInfoCards("s12-cards-grid", t.s12Cards, false);
    fillInfoCards("s13-cards-grid", t.s13Cards, true);
    fillInfoCards("s14-cards-grid", t.s14Cards, true);

    // Section 11: Editorial Responsibility Checklist
    const s11List = document.getElementById("s11-checklist");
    if (s11List) {
      s11List.innerHTML = t.s11Checks
        .map(
          (txt) => `
          <div class="check-item">
            <span class="check-icon" aria-hidden="true">✓</span>
            <p>${escapeHtml(txt)}</p>
          </div>`
        )
        .join("");
    }

    // Section 15: ProMedia Closing Statement Paragraphs
    const s15Body = document.getElementById("s15-paragraphs");
    if (s15Body) {
      s15Body.innerHTML = t.s15Paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }
  }

  function setLang(lang) {
    if (lang !== "ar" && lang !== "en") lang = "ar";
    currentLang = lang;

    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    try {
      localStorage.setItem("formula_lang", lang);
    } catch (_) {
      // Ignore storage restrictions
    }

    const t = window.FORMULA_DATA.ui[lang];
    applyStaticStrings(t);
    renderDynamicSections(lang, t);

    // Notify navigation & interactive modules to re-render language-specific UI
    if (window.FormulaNav && typeof window.FormulaNav.renderMenus === "function") {
      window.FormulaNav.renderMenus(lang);
    }
    if (window.FormulaInteractions && typeof window.FormulaInteractions.renderAll === "function") {
      window.FormulaInteractions.renderAll(lang);
    }
  }

  function toggleLang() {
    setLang(currentLang === "ar" ? "en" : "ar");
  }

  function init() {
    let saved = "ar";
    try {
      const stored = localStorage.getItem("formula_lang");
      if (stored === "ar" || stored === "en") saved = stored;
    } catch (_) {
      saved = "ar";
    }

    const toggleBtn = document.getElementById("btn-lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", toggleLang);
    }

    setLang(saved);
  }

  return { init, setLang, toggleLang, getLang };
})();
