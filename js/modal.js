/* ==========================================================================
   Accessible Detail Modal with Focus Trapping — FR-03 & NFR-02
   ========================================================================== */
(function (global) {
  "use strict";

  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function createModalController(elements, getLang) {
    const backdropEl = elements.backdropEl;
    const dialogEl = elements.dialogEl;
    const categoryEl = elements.categoryEl;
    const statusBadgeEl = elements.statusBadgeEl;
    const titleEl = elements.titleEl;
    const summaryEl = elements.summaryEl;
    const highlightsEl = elements.highlightsEl;
    const tagsEl = elements.tagsEl;
    const closeTopBtn = elements.closeTopBtn;
    const closeFooterBtn = elements.closeFooterBtn;
    const backgroundLandmarks = elements.backgroundLandmarks || [];

    let activeItem = null;
    let savedTriggerEl = null;

    function t(key) {
      return global.PortfolioI18N.t(key, getLang());
    }

    function setBackgroundHidden(hidden) {
      backgroundLandmarks.forEach(function (el) {
        if (!el) {
          return;
        }
        if (hidden) {
          el.setAttribute("aria-hidden", "true");
        } else {
          el.removeAttribute("aria-hidden");
        }
      });
    }

    function getFocusableElements() {
      return Array.prototype.slice
        .call(dialogEl.querySelectorAll(FOCUSABLE_SELECTOR))
        .filter(function (el) {
          return !el.hidden && el.offsetParent !== null;
        });
    }

    function populate(item) {
      if (!item) {
        return;
      }
      const lang = getLang();
      const categoryLabels = t("categoryLabels") || {};

      categoryEl.textContent = categoryLabels[item.category] || item.category;

      if (item.upcoming) {
        statusBadgeEl.textContent = t("badgeUpcoming");
        statusBadgeEl.hidden = false;
      } else {
        statusBadgeEl.textContent = "";
        statusBadgeEl.hidden = true;
      }

      titleEl.textContent = item.title[lang] || item.title.en;
      summaryEl.textContent = item.summary[lang] || item.summary.en;

      while (highlightsEl.firstChild) {
        highlightsEl.removeChild(highlightsEl.firstChild);
      }
      const list = item.highlights[lang] || item.highlights.en || [];
      list.forEach(function (point) {
        const li = document.createElement("li");
        li.textContent = point;
        highlightsEl.appendChild(li);
      });

      while (tagsEl.firstChild) {
        tagsEl.removeChild(tagsEl.firstChild);
      }
      (item.tags || []).forEach(function (tag) {
        const span = document.createElement("span");
        span.className = "tag-pill";
        span.textContent = tag;
        tagsEl.appendChild(span);
      });
    }

    function open(item, triggerEl) {
      activeItem = item;
      const candidateTrigger =
        triggerEl ||
        (document.activeElement && document.activeElement !== document.body
          ? document.activeElement
          : null);
      savedTriggerEl = candidateTrigger;

      populate(item);

      backdropEl.hidden = false;
      document.body.classList.add("modal-open");
      setBackgroundHidden(true);

      const focusable = getFocusableElements();
      if (focusable.length > 0) {
        focusable[0].focus();
      } else if (dialogEl) {
        dialogEl.focus();
      }
    }

    function close() {
      if (backdropEl.hidden) {
        return;
      }
      backdropEl.hidden = true;
      document.body.classList.remove("modal-open");
      setBackgroundHidden(false);
      activeItem = null;

      const returnTarget = savedTriggerEl;
      savedTriggerEl = null;

      if (
        returnTarget &&
        document.contains(returnTarget) &&
        typeof returnTarget.focus === "function"
      ) {
        returnTarget.focus();
      }
    }

    function refreshLocale() {
      if (!backdropEl.hidden && activeItem) {
        populate(activeItem);
      }
    }

    function isOpen() {
      return !backdropEl.hidden;
    }

    function handleKeyDown(event) {
      if (backdropEl.hidden) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements();
        if (focusable.length === 0) {
          event.preventDefault();
          dialogEl.focus();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const current = document.activeElement;

        if (!dialogEl.contains(current)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
          return;
        }

        if (event.shiftKey && current === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    function handleFocusIn(event) {
      if (backdropEl.hidden) {
        return;
      }
      if (!dialogEl.contains(event.target)) {
        const focusable = getFocusableElements();
        if (focusable.length > 0) {
          focusable[0].focus();
        } else {
          dialogEl.focus();
        }
      }
    }

    if (closeTopBtn) {
      closeTopBtn.addEventListener("click", close);
    }
    if (closeFooterBtn) {
      closeFooterBtn.addEventListener("click", close);
    }

    backdropEl.addEventListener("click", function (event) {
      if (event.target === backdropEl) {
        close();
      }
    });

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocusIn);

    return {
      open: open,
      close: close,
      isOpen: isOpen,
      refreshLocale: refreshLocale
    };
  }

  global.PortfolioModal = {
    createModalController: createModalController
  };
})(window);