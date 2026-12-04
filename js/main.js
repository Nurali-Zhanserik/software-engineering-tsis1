/* ==========================================================================
   Main Portfolio Controller — Orchestrates i18n, Theme, Mobile Menu & Modal
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_LANG_KEY = "preferred_lang";
  const STORAGE_THEME_KEY = "preferred_theme";
  const DESKTOP_BREAKPOINT = 860;

  const memoryStorage = {
    preferred_lang: null,
    preferred_theme: null
  };

  let currentLang = "en";
  let currentTheme = "dark";
  let activeFilter = "all";
  let isMobileMenuOpen = false;

  let cliController = null;
  let modalController = null;

  function t(key) {
    return global.PortfolioI18N.t(key, currentLang);
  }

  function announce(message) {
    const announcer = document.getElementById("live-announcer");
    if (!announcer) {
      return;
    }
    announcer.textContent = "";
    window.setTimeout(function () {
      announcer.textContent = message;
    }, 30);
  }

  function safeStorageGet(key) {
    try {
      const value = window.localStorage.getItem(key);
      if (value !== null) {
        memoryStorage[key] = value;
        return value;
      }
    } catch (_err) {
      /* Storage blocked by browser policy; fall back to in-memory state */
    }
    return Object.prototype.hasOwnProperty.call(memoryStorage, key)
      ? memoryStorage[key]
      : null;
  }

  function safeStorageSet(key, value) {
    memoryStorage[key] = value;
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      /* Storage blocked or quota exceeded; retain in-memory state */
    }
  }

  /* ========================================================================
     Mobile Hamburger Navigation (NFR-01, NFR-02)
     ======================================================================== */
  function setMobileMenuOpen(open, restoreFocus) {
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const navEl = document.getElementById("primary-nav");
    if (!menuBtn || !navEl) {
      return;
    }

    isMobileMenuOpen = Boolean(open);
    menuBtn.setAttribute("aria-expanded", isMobileMenuOpen ? "true" : "false");
    menuBtn.setAttribute(
      "aria-label",
      isMobileMenuOpen ? t("mobileMenuCloseLabel") : t("mobileMenuOpenLabel")
    );
    navEl.classList.toggle("is-open", isMobileMenuOpen);

    if (!isMobileMenuOpen && restoreFocus) {
      menuBtn.focus();
    }
  }

  function setupMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const navEl = document.getElementById("primary-nav");
    if (!menuBtn || !navEl) {
      return;
    }

    menuBtn.addEventListener("click", function () {
      setMobileMenuOpen(!isMobileMenuOpen, false);
    });

    const navLinks = navEl.querySelectorAll(".nav-link");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (isMobileMenuOpen) {
          setMobileMenuOpen(false, false);
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        isMobileMenuOpen &&
        (!modalController || !modalController.isOpen())
      ) {
        event.preventDefault();
        setMobileMenuOpen(false, true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= DESKTOP_BREAKPOINT && isMobileMenuOpen) {
        setMobileMenuOpen(false, false);
      }
    });
  }

  /* ========================================================================
     Theme Management (FR-07)
     ======================================================================== */
  function initTheme() {
    const saved = safeStorageGet(STORAGE_THEME_KEY);
    if (saved === "dark" || saved === "light") {
      currentTheme = saved;
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
    ) {
      currentTheme = "light";
    } else {
      currentTheme = "dark";
    }
    applyTheme(currentTheme, false);
  }

  function applyTheme(theme, shouldAnnounce) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    safeStorageSet(STORAGE_THEME_KEY, currentTheme);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute(
        "aria-pressed",
        currentTheme === "light" ? "true" : "false"
      );
    }

    if (shouldAnnounce) {
      announce(
        currentTheme === "dark" ? t("announceThemeDark") : t("announceThemeLight")
      );
    }
  }

  /* ========================================================================
     Static DOM Translation & Rendering (FR-01, FR-02, FR-03, FR-05)
     ======================================================================== */
  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t("metaDescription"));
    }

    const textNodes = document.querySelectorAll("[data-i18n]");
    textNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const translated = t(key);
      if (typeof translated === "string") {
        el.textContent = translated;
      }
    });

    const placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
    placeholderNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const translated = t(key);
      if (typeof translated === "string") {
        el.setAttribute("placeholder", translated);
      }
    });

    const ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    ariaNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const translated = t(key);
      if (typeof translated === "string") {
        el.setAttribute("aria-label", translated);
      }
    });

    const menuBtn = document.getElementById("mobile-menu-toggle");
    if (menuBtn) {
      menuBtn.setAttribute(
        "aria-label",
        isMobileMenuOpen ? t("mobileMenuCloseLabel") : t("mobileMenuOpenLabel")
      );
    }

    const langButtons = document.querySelectorAll(".lang-btn");
    langButtons.forEach(function (btn) {
      const btnLang = btn.getAttribute("data-lang");
      const isActive = btnLang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    updateFilterButtonsText();
  }

  function updateFilterButtonsText() {
    const items = global.PortfolioData.WORK_ITEMS || [];
    const counts = {
      all: items.length,
      coursework: items.filter(function (i) {
        return i.category === "coursework";
      }).length,
      labs: items.filter(function (i) {
        return i.category === "labs";
      }).length,
      projects: items.filter(function (i) {
        return i.category === "projects";
      }).length
    };

    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(function (btn) {
      const cat = btn.getAttribute("data-filter");
      let baseLabel = t("filterAll");
      if (cat === "coursework") {
        baseLabel = t("filterCoursework");
      } else if (cat === "labs") {
        baseLabel = t("filterLabs");
      } else if (cat === "projects") {
        baseLabel = t("filterProjects");
      }
      const count = Object.prototype.hasOwnProperty.call(counts, cat)
        ? counts[cat]
        : 0;
      btn.textContent = baseLabel + " (" + count + ")";
      const isPressed = cat === activeFilter;
      btn.classList.toggle("active", isPressed);
      btn.setAttribute("aria-pressed", isPressed ? "true" : "false");
    });
  }

  function renderEducation() {
    const container = document.getElementById("education-timeline");
    if (!container) {
      return;
    }
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const records = global.PortfolioData.EDUCATION_DATA || [];
    records.forEach(function (edu) {
      const li = document.createElement("li");
      li.className = "timeline-item";

      const marker = document.createElement("span");
      marker.className = "timeline-marker";
      marker.setAttribute("aria-hidden", "true");
      li.appendChild(marker);

      const period = document.createElement("span");
      period.className = "timeline-period";
      period.textContent = edu.period[currentLang] || edu.period.en;
      li.appendChild(period);

      const institution = document.createElement("h3");
      institution.className = "timeline-institution";
      institution.textContent = edu.institution[currentLang] || edu.institution.en;
      li.appendChild(institution);

      const program = document.createElement("p");
      program.className = "timeline-program";
      program.textContent = edu.program[currentLang] || edu.program.en;
      li.appendChild(program);

      const detail = document.createElement("p");
      detail.className = "timeline-detail";
      detail.textContent = edu.detail[currentLang] || edu.detail.en;
      li.appendChild(detail);

      container.appendChild(li);
    });
  }

  function renderWorkGrid() {
    const grid = document.getElementById("work-grid");
    const statusEl = document.getElementById("filter-status");
    if (!grid) {
      return;
    }

    while (grid.firstChild) {
      grid.removeChild(grid.firstChild);
    }

    const allItems = global.PortfolioData.WORK_ITEMS || [];
    const filtered =
      activeFilter === "all"
        ? allItems
        : allItems.filter(function (item) {
            return item.category === activeFilter;
          });

    const categoryLabels = t("categoryLabels") || {};

    filtered.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "work-card";

      const contentWrapper = document.createElement("div");

      const topRow = document.createElement("div");
      topRow.className = "work-card-top";

      const catBadge = document.createElement("span");
      catBadge.className = "badge badge-category";
      catBadge.textContent = categoryLabels[item.category] || item.category;
      topRow.appendChild(catBadge);

      if (item.upcoming) {
        const upcomingBadge = document.createElement("span");
        upcomingBadge.className = "badge badge-upcoming";
        upcomingBadge.textContent = t("badgeUpcoming");
        topRow.appendChild(upcomingBadge);
      }

      contentWrapper.appendChild(topRow);

      const title = document.createElement("h3");
      title.className = "work-card-title";
      title.textContent = item.title[currentLang] || item.title.en;
      contentWrapper.appendChild(title);

      const summary = document.createElement("p");
      summary.className = "work-card-summary";
      summary.textContent = item.summary[currentLang] || item.summary.en;
      contentWrapper.appendChild(summary);

      const tagList = document.createElement("div");
      tagList.className = "tag-list";
      (item.tags || []).forEach(function (tag) {
        const pill = document.createElement("span");
        pill.className = "tag-pill";
        pill.textContent = tag;
        tagList.appendChild(pill);
      });
      contentWrapper.appendChild(tagList);

      card.appendChild(contentWrapper);

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "card-inspect-btn";
      inspectBtn.setAttribute("data-item-id", item.id);
      inspectBtn.textContent = t("inspectBtn");
      inspectBtn.addEventListener("click", function () {
        if (modalController) {
          modalController.open(item, inspectBtn);
        }
      });
      card.appendChild(inspectBtn);

      grid.appendChild(card);
    });

    if (statusEl) {
      statusEl.textContent = t("filterCountTemplate").replace(
        "{count}",
        String(filtered.length)
      );
    }
  }

  function renderSports() {
    const grid = document.getElementById("sports-grid");
    if (!grid) {
      return;
    }

    while (grid.firstChild) {
      grid.removeChild(grid.firstChild);
    }

    const sports = global.PortfolioData.SPORTS_DATA || [];
    sports.forEach(function (sport) {
      const card = document.createElement("article");
      card.className = "sport-card";

      const header = document.createElement("div");
      header.className = "sport-card-header";

      const title = document.createElement("h3");
      title.className = "sport-title";
      title.textContent = sport.title[currentLang] || sport.title.en;
      header.appendChild(title);

      if (sport.award) {
        const badge = document.createElement("span");
        badge.className = "badge badge-award";
        badge.textContent = sport.award[currentLang] || sport.award.en;
        header.appendChild(badge);
      }

      card.appendChild(header);

      const desc = document.createElement("p");
      desc.className = "sport-desc";
      desc.textContent = sport.description[currentLang] || sport.description.en;
      card.appendChild(desc);

      grid.appendChild(card);
    });
  }

  function setLanguage(lang, shouldAnnounce) {
    currentLang = global.PortfolioI18N.normalizeLang(lang);
    safeStorageSet(STORAGE_LANG_KEY, currentLang);

    applyStaticTranslations();
    renderEducation();
    renderWorkGrid();
    renderSports();

    if (cliController) {
      cliController.resetWithWelcome();
    }
    if (modalController) {
      modalController.refreshLocale();
    }

    clearContactErrors();

    if (shouldAnnounce) {
      announce(t("announceLangChanged"));
    }
  }

  /* ========================================================================
     Static Contact Form Validation + mailto: Fallback (FR-06, NFR-04)
     ======================================================================== */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function clearContactErrors() {
    const fields = [
      { inputId: "contact-name", errorId: "error-name" },
      { inputId: "contact-email", errorId: "error-email" },
      { inputId: "contact-message", errorId: "error-message" }
    ];

    fields.forEach(function (pair) {
      const inputEl = document.getElementById(pair.inputId);
      const errorEl = document.getElementById(pair.errorId);
      if (inputEl) {
        inputEl.removeAttribute("aria-invalid");
      }
      if (errorEl) {
        errorEl.textContent = "";
      }
    });

    const feedbackEl = document.getElementById("form-feedback");
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = "";
      feedbackEl.classList.remove("is-error");
    }
  }

  function validateContactForm() {
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const msgInput = document.getElementById("contact-message");

    const nameError = document.getElementById("error-name");
    const emailError = document.getElementById("error-email");
    const msgError = document.getElementById("error-message");

    clearContactErrors();

    const nameVal = (nameInput.value || "").trim();
    const emailVal = (emailInput.value || "").trim();
    const msgVal = (msgInput.value || "").trim();

    let firstInvalid = null;

    if (nameVal.length < 2) {
      nameInput.setAttribute("aria-invalid", "true");
      nameError.textContent = t("errNameRequired");
      firstInvalid = firstInvalid || nameInput;
    }

    if (!emailVal) {
      emailInput.setAttribute("aria-invalid", "true");
      emailError.textContent = t("errEmailRequired");
      firstInvalid = firstInvalid || emailInput;
    } else if (!isValidEmail(emailVal)) {
      emailInput.setAttribute("aria-invalid", "true");
      emailError.textContent = t("errEmailInvalid");
      firstInvalid = firstInvalid || emailInput;
    }

    if (msgVal.length < 10) {
      msgInput.setAttribute("aria-invalid", "true");
      msgError.textContent = t("errMessageRequired");
      firstInvalid = firstInvalid || msgInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      name: nameVal,
      email: emailVal,
      message: msgVal
    };
  }

  function formatInquiryText(data) {
    return [
      t("mailBodyHeaderFrom") + ": " + data.name,
      t("mailBodyHeaderEmail") + ": " + data.email,
      "",
      t("mailBodyHeaderMessage") + ":",
      data.message
    ].join("\n");
  }

  function showFormFeedback(message, isError) {
    const feedbackEl = document.getElementById("form-feedback");
    if (!feedbackEl) {
      return;
    }
    feedbackEl.textContent = message;
    feedbackEl.classList.toggle("is-error", Boolean(isError));
    feedbackEl.hidden = false;
  }

  function setupContactForm() {
    const formEl = document.getElementById("contact-form");
    const copyBtn = document.getElementById("copy-inquiry-btn");
    if (!formEl) {
      return;
    }

    formEl.addEventListener("submit", function (event) {
      event.preventDefault();
      const validated = validateContactForm();
      if (!validated) {
        return;
      }

      const subject = t("mailSubjectTemplate").replace("{name}", validated.name);
      const body = formatInquiryText(validated);
      const mailtoUri =
        "mailto:?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      showFormFeedback(t("feedbackMailtoOpened"), false);
      window.location.href = mailtoUri;
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const validated = validateContactForm();
        if (!validated) {
          return;
        }

        const formatted =
          t("mailSubjectTemplate").replace("{name}", validated.name) +
          "\n\n" +
          formatInquiryText(validated);

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(formatted)
            .then(function () {
              showFormFeedback(t("feedbackCopied"), false);
            })
            .catch(function () {
              showFormFeedback(t("feedbackCopyFailed"), true);
            });
        } else {
          showFormFeedback(t("feedbackCopyFailed"), true);
        }
      });
    }
  }

  /* ========================================================================
     Initialization
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    setupMobileMenu();

    const savedLang = safeStorageGet(STORAGE_LANG_KEY);
    currentLang = global.PortfolioI18N.normalizeLang(savedLang || "en");

    cliController = global.PortfolioCLI.createCLIController(
      {
        outputEl: document.getElementById("cli-output"),
        formEl: document.getElementById("cli-form"),
        inputEl: document.getElementById("cli-input"),
        clearBtnEl: document.getElementById("cli-clear-btn"),
        chipButtons: Array.prototype.slice.call(
          document.querySelectorAll(".cli-chip")
        )
      },
      function () {
        return currentLang;
      }
    );

    modalController = global.PortfolioModal.createModalController(
      {
        backdropEl: document.getElementById("detail-modal"),
        dialogEl: document.querySelector("#detail-modal .modal-dialog"),
        categoryEl: document.getElementById("modal-category"),
        statusBadgeEl: document.getElementById("modal-status-badge"),
        titleEl: document.getElementById("modal-title"),
        summaryEl: document.getElementById("modal-summary"),
        highlightsEl: document.getElementById("modal-highlights"),
        tagsEl: document.getElementById("modal-tags"),
        closeTopBtn: document.getElementById("modal-close-btn"),
        closeFooterBtn: document.getElementById("modal-close-footer-btn"),
        backgroundLandmarks: [
          document.getElementById("site-header"),
          document.getElementById("main-content"),
          document.getElementById("site-footer")
        ]
      },
      function () {
        return currentLang;
      }
    );

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark", true);
      });
    }

    const langButtons = document.querySelectorAll(".lang-btn");
    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetLang = btn.getAttribute("data-lang");
        if (targetLang && targetLang !== currentLang) {
          setLanguage(targetLang, true);
        }
      });
    });

    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter") || "all";
        activeFilter = filter;
        updateFilterButtonsText();
        renderWorkGrid();
      });
    });

    setupContactForm();
    setLanguage(currentLang, false);
  });
})(window);