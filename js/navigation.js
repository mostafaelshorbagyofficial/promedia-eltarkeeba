/* ==========================================================================
   THE FORMULA | التركيبة — Navigation, Progress, Dots & Fullscreen
   Uses IntersectionObserver; strictly preserves native vertical & keyboard scroll
   ========================================================================== */

window.FormulaNav = (function () {
  let sections = [];
  let activeIndex = 0;

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function scrollToSection(index) {
    if (!sections.length) return;
    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    sections[clamped].scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateActiveUI(index) {
    activeIndex = index;

    const counterEl = document.getElementById("nav-current-num");
    if (counterEl) {
      counterEl.textContent = pad2(index);
    }

    document.querySelectorAll(".dot-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
      btn.setAttribute("aria-current", i === index ? "true" : "false");
    });

    document.querySelectorAll(".mobile-drawer-link").forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
    });
  }

  function updateProgressBar() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));

    const fill = document.getElementById("progress-fill");
    const track = document.getElementById("progress-track");
    if (fill) fill.style.width = pct.toFixed(2) + "%";
    if (track) track.setAttribute("aria-valuenow", String(Math.round(pct)));
  }

  function renderMenus(lang) {
    const meta = window.FORMULA_DATA.sectionsMeta;

    // Desktop Side Dots with Tooltips
    const dotsContainer = document.getElementById("section-dots");
    if (dotsContainer) {
      dotsContainer.innerHTML = meta
        .map(
          (sec, idx) => `
          <div class="dot-item">
            <button type="button" class="dot-btn ${idx === activeIndex ? "active" : ""}" data-target-index="${idx}" aria-label="${sec.num} — ${sec[lang]}" aria-current="${idx === activeIndex ? "true" : "false"}"></button>
            <span class="dot-tooltip">${sec.num} · ${sec[lang]}</span>
          </div>`
        )
        .join("");

      dotsContainer.querySelectorAll(".dot-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          scrollToSection(Number(btn.getAttribute("data-target-index")));
        });
      });
    }

    // Mobile Drawer Links
    const drawerList = document.getElementById("mobile-drawer-list");
    if (drawerList) {
      drawerList.innerHTML = meta
        .map(
          (sec, idx) => `
          <li>
            <button type="button" class="mobile-drawer-link ${idx === activeIndex ? "active" : ""}" data-target-index="${idx}">
              <span class="mobile-drawer-num">${sec.num}</span>
              <span>${sec[lang]}</span>
            </button>
          </li>`
        )
        .join("");

      drawerList.querySelectorAll(".mobile-drawer-link").forEach((btn) => {
        btn.addEventListener("click", () => {
          closeDrawer();
          scrollToSection(Number(btn.getAttribute("data-target-index")));
        });
      });
    }
  }

  function openDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const menuBtn = document.getElementById("btn-mobile-menu");
    if (drawer) {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    }
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const menuBtn = document.getElementById("btn-mobile-menu");
    if (drawer) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  function toggleFullscreen() {
    const doc = document;
    const docEl = document.documentElement;
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      }
    } else {
      if (doc.exitFullscreen) {
        doc.exitFullscreen().catch(() => {});
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
      }
    }
  }

  function init() {
    sections = Array.from(document.querySelectorAll(".proposal-section"));

    // IntersectionObserver for Active Section Tracking
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          let best = null;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!best || entry.intersectionRatio > best.intersectionRatio) {
                best = entry;
              }
            }
          });
          if (best) {
            const idx = Number(best.target.getAttribute("data-section-index"));
            if (!Number.isNaN(idx)) updateActiveUI(idx);
          }
        },
        {
          rootMargin: "-25% 0px -45% 0px",
          threshold: [0.1, 0.25, 0.5, 0.75]
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    // Prev / Next Controls
    const prevBtn = document.getElementById("btn-prev-section");
    const nextBtn = document.getElementById("btn-next-section");
    const startBtn = document.getElementById("btn-start-presentation");

    if (prevBtn) prevBtn.addEventListener("click", () => scrollToSection(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => scrollToSection(activeIndex + 1));
    if (startBtn) startBtn.addEventListener("click", () => scrollToSection(1));

    // Fullscreen Button
    const fsBtn = document.getElementById("btn-fullscreen");
    if (fsBtn) fsBtn.addEventListener("click", toggleFullscreen);

    // Interactive Clickable Progress Track
    const track = document.getElementById("progress-track");
    if (track) {
      track.addEventListener("click", (e) => {
        const rect = track.getBoundingClientRect();
        const isRtl = document.documentElement.getAttribute("dir") === "rtl";
        let ratio = (e.clientX - rect.left) / rect.width;
        if (isRtl) ratio = 1 - ratio;
        ratio = Math.max(0, Math.min(1, ratio));
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
      });
    }

    // Mobile Drawer Events
    const menuBtn = document.getElementById("btn-mobile-menu");
    const closeBtn = document.getElementById("btn-close-drawer");
    if (menuBtn) menuBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    // Escape closes mobile drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    // Smooth Scroll Progress Listener (passive, zero scroll locking)
    window.addEventListener("scroll", updateProgressBar, { passive: true });
    window.addEventListener("resize", updateProgressBar, { passive: true });
    updateProgressBar();
  }

  return { init, renderMenus, scrollToSection };
})();
