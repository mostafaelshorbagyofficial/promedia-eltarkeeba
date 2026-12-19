/* ==========================================================================
   THE FORMULA | التركيبة — Interactive Modules
   Studio Zone Switcher, 12-Episode Explorer, Lightbox Modal & Scroll Reveals
   ========================================================================== */

window.FormulaInteractions = (function () {
  let activeStudioZoneIndex = 0;
  let activeEpisodeIndex = 0;
  let lastFocusedEl = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. STUDIO 5-ZONE INTERACTIVE SWITCHER
     ------------------------------------------------------------------------ */
  function renderStudioZones(lang) {
    const zones = window.FORMULA_DATA.studioZones;
    const t = window.FORMULA_DATA.ui[lang];
    const tabsEl = document.getElementById("studio-zone-tabs");
    const stageEl = document.getElementById("studio-zone-stage");
    if (!tabsEl || !stageEl) return;

    tabsEl.innerHTML = zones
      .map(
        (z, idx) => `
        <button type="button" class="studio-tab-btn ${idx === activeStudioZoneIndex ? "active" : ""}" role="tab" aria-selected="${idx === activeStudioZoneIndex ? "true" : "false"}" data-zone-idx="${idx}">
          ${escapeHtml(z.code[lang])} · ${escapeHtml(z.title[lang])}
        </button>`
      )
      .join("");

    tabsEl.querySelectorAll(".studio-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStudioZoneIndex = Number(btn.getAttribute("data-zone-idx"));
        renderStudioZones(window.FormulaLang.getLang());
      });
    });

    const z = zones[activeStudioZoneIndex];
    stageEl.innerHTML = `
      <div class="media-frame" data-lightbox-src="${escapeHtml(z.image)}" data-lightbox-caption="${escapeHtml(z.caption[lang])}">
        <img src="${escapeHtml(z.image)}" alt="${escapeHtml(z.title[lang])}">
        <span class="media-zoom-hint">${escapeHtml(t.zoomHint)}</span>
      </div>
      <div class="studio-zone-info">
        <div class="studio-zone-code">${escapeHtml(z.code[lang])}</div>
        <h3>${escapeHtml(z.title[lang])}</h3>
        <p>${escapeHtml(z.desc[lang])}</p>
        <ul class="studio-features-list">
          ${z.features[lang].map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     2. SEASON ONE — 12 EPISODES EXPLORER & VISUAL ATLAS
     ------------------------------------------------------------------------ */
  function renderEpisodes(lang) {
    const eps = window.FORMULA_DATA.episodes;
    const t = window.FORMULA_DATA.ui[lang];
    const indexBar = document.getElementById("episodes-index-bar");
    const spotlight = document.getElementById("episode-spotlight");
    const atlas = document.getElementById("episodes-atlas-grid");

    if (indexBar) {
      indexBar.innerHTML = eps
        .map(
          (ep, idx) => `
          <button type="button" class="ep-pill-btn ${idx === activeEpisodeIndex ? "active" : ""}" role="tab" aria-selected="${idx === activeEpisodeIndex ? "true" : "false"}" data-ep-idx="${idx}">
            <span class="ep-pill-num">${escapeHtml(t.s07EpWord)} ${escapeHtml(ep.num)}</span>
            <span class="ep-pill-title">${escapeHtml(ep.title[lang])}</span>
          </button>`
        )
        .join("");

      indexBar.querySelectorAll(".ep-pill-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeEpisodeIndex = Number(btn.getAttribute("data-ep-idx"));
          renderEpisodes(window.FormulaLang.getLang());
        });
      });
    }

    if (spotlight) {
      const ep = eps[activeEpisodeIndex];
      const fullCaption = `${t.s07EpWord} ${ep.num}: ${ep.title[lang]} — ${ep.question[lang]}`;

      spotlight.innerHTML = `
        <div class="episode-spotlight-hero">
          <div class="episode-spotlight-media">
            <div class="media-frame" data-lightbox-src="${escapeHtml(ep.image)}" data-lightbox-caption="${escapeHtml(fullCaption)}">
              <img src="${escapeHtml(ep.image)}" alt="${escapeHtml(fullCaption)}">
              <span class="media-zoom-hint">${escapeHtml(t.zoomHint)}</span>
            </div>
          </div>
          <div class="episode-spotlight-body">
            <div class="episode-ep-badge">
              <span>${escapeHtml(t.s07EpWord)} ${escapeHtml(ep.num)} / 12</span>
            </div>
            <h3>${escapeHtml(ep.title[lang])}</h3>
            <p class="episode-question">${escapeHtml(ep.question[lang])}</p>
            <p class="episode-atmosphere">${escapeHtml(ep.atmosphere[lang])}</p>
            <div class="episode-nav-controls">
              <button type="button" class="nav-btn" id="btn-ep-prev">${escapeHtml(t.s07PrevEp)}</button>
              <button type="button" class="nav-btn" id="btn-ep-next">${escapeHtml(t.s07NextEp)}</button>
            </div>
          </div>
        </div>
        <div class="episode-details-grid">
          <div class="episode-detail-cell">
            <h4>${escapeHtml(t.s07Labels.opening)}</h4>
            <p>${escapeHtml(ep.opening[lang])}</p>
          </div>
          <div class="episode-detail-cell">
            <h4>${escapeHtml(t.s07Labels.location)}</h4>
            <p>${escapeHtml(ep.location[lang])}</p>
          </div>
          <div class="episode-detail-cell">
            <h4>${escapeHtml(t.s07Labels.journey)}</h4>
            <p>${escapeHtml(ep.journey[lang])}</p>
          </div>
          <div class="episode-detail-cell">
            <h4>${escapeHtml(t.s07Labels.graphics)}</h4>
            <p>${escapeHtml(ep.graphics[lang])}</p>
          </div>
          <div class="episode-detail-cell">
            <h4>${escapeHtml(t.s07Labels.closing)}</h4>
            <p>${escapeHtml(ep.closing[lang])}</p>
          </div>
        </div>
      `;

      const prevEpBtn = document.getElementById("btn-ep-prev");
      const nextEpBtn = document.getElementById("btn-ep-next");
      if (prevEpBtn) {
        prevEpBtn.addEventListener("click", () => {
          activeEpisodeIndex = (activeEpisodeIndex - 1 + eps.length) % eps.length;
          renderEpisodes(window.FormulaLang.getLang());
        });
      }
      if (nextEpBtn) {
        nextEpBtn.addEventListener("click", () => {
          activeEpisodeIndex = (activeEpisodeIndex + 1) % eps.length;
          renderEpisodes(window.FormulaLang.getLang());
        });
      }
    }

    if (atlas) {
      atlas.innerHTML = eps
        .map(
          (ep, idx) => `
          <article class="ep-atlas-card">
            <div class="media-frame" data-lightbox-src="${escapeHtml(ep.image)}" data-lightbox-caption="${escapeHtml(t.s07EpWord + " " + ep.num + ": " + ep.title[lang] + " — " + ep.question[lang])}">
              <img src="${escapeHtml(ep.image)}" alt="${escapeHtml(ep.title[lang])}" loading="lazy">
              <span class="media-zoom-hint">${escapeHtml(t.zoomHint)}</span>
            </div>
            <div class="ep-atlas-body">
              <div class="ep-atlas-top">
                <span>${escapeHtml(t.s07EpWord)} ${escapeHtml(ep.num)}</span>
              </div>
              <h4>${escapeHtml(ep.title[lang])}</h4>
              <p class="ep-atlas-q">${escapeHtml(ep.question[lang])}</p>
              <p class="ep-atlas-desc">${escapeHtml(ep.atmosphere[lang])}</p>
              <button type="button" class="ep-atlas-action" data-jump-ep="${idx}">
                ${escapeHtml(t.s07InspectEp)}
              </button>
            </div>
          </article>`
        )
        .join("");

      atlas.querySelectorAll("[data-jump-ep]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeEpisodeIndex = Number(btn.getAttribute("data-jump-ep"));
          renderEpisodes(window.FormulaLang.getLang());
          const sp = document.getElementById("episode-spotlight");
          if (sp) sp.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. IMAGE LIGHTBOX MODAL (Delegated Click Handler)
     ------------------------------------------------------------------------ */
  function openLightbox(src, caption) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (!modal || !img || !cap) return;

    lastFocusedEl = document.activeElement;
    img.src = src;
    img.alt = caption || "";
    cap.textContent = caption || "";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function bindLightbox() {
    document.addEventListener("click", (e) => {
      const frame = e.target.closest(".media-frame[data-lightbox-src]");
      if (!frame) return;

      const src = frame.getAttribute("data-lightbox-src");
      let caption = frame.getAttribute("data-lightbox-caption") || "";
      const captionKey = frame.getAttribute("data-lightbox-caption-key");
      if (captionKey) {
        const lang = window.FormulaLang.getLang();
        caption = window.FORMULA_DATA.ui[lang][captionKey] || caption;
      }
      openLightbox(src, caption);
    });

    const closeBtn = document.getElementById("lightbox-close");
    const modal = document.getElementById("lightbox-modal");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     4. SUBTLE SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => revealObserver.observe(el));
  }

  function renderAll(lang) {
    renderStudioZones(lang);
    renderEpisodes(lang);
  }

  function init() {
    bindLightbox();
    initScrollReveals();
  }

  return { init, renderAll, openLightbox, closeLightbox };
})();
