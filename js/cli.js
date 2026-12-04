/* ==========================================================================
   Interactive XSS-Safe Browser CLI Terminal — FR-04 & NFR-04
   Strict rule: Never use innerHTML; render all text via createElement/textContent.
   ========================================================================== */
(function (global) {
  "use strict";

  const SUPPORTED_COMMANDS = [
    "whoami",
    "skills",
    "education",
    "sports",
    "contact",
    "help",
    "clear"
  ];

  function createCLIController(elements, getLang) {
    const outputEl = elements.outputEl;
    const formEl = elements.formEl;
    const inputEl = elements.inputEl;
    const clearBtnEl = elements.clearBtnEl;
    const chipButtons = elements.chipButtons || [];

    const commandHistory = [];
    let historyCursor = -1;

    function t(key) {
      return global.PortfolioI18N.t(key, getLang());
    }

    function appendLine(container, text, className) {
      const p = document.createElement("p");
      p.className = className ? "cli-response-line " + className : "cli-response-line";
      p.textContent = text;
      container.appendChild(p);
    }

    function renderWelcome() {
      const block = document.createElement("div");
      block.className = "cli-entry";
      appendLine(block, t("cliWelcomeLine1"), "cli-response-muted");
      appendLine(block, t("cliWelcomeLine2"), "cli-response-muted");
      outputEl.appendChild(block);
    }

    function clearOutput() {
      while (outputEl.firstChild) {
        outputEl.removeChild(outputEl.firstChild);
      }
    }

    function resetWithWelcome() {
      clearOutput();
      renderWelcome();
    }

    function executeCommand(rawInput) {
      const trimmed = String(rawInput || "").trim();
      if (!trimmed) {
        return;
      }

      commandHistory.push(trimmed);
      historyCursor = commandHistory.length;

      const normalized = trimmed.toLowerCase();

      if (normalized === "clear") {
        clearOutput();
        return;
      }

      const entry = document.createElement("div");
      entry.className = "cli-entry";

      const echo = document.createElement("div");
      echo.className = "cli-cmd-echo";
      echo.textContent = "guest@nurali:~$ " + trimmed;
      entry.appendChild(echo);

      switch (normalized) {
        case "help": {
          appendLine(entry, t("cliHelpHeader"), "cli-response-muted");
          const items = t("cliHelpItems");
          if (Array.isArray(items)) {
            items.forEach(function (line) {
              appendLine(entry, "  " + line, "");
            });
          }
          break;
        }
        case "whoami": {
          const lines = t("cliWhoamiLines");
          if (Array.isArray(lines)) {
            lines.forEach(function (line) {
              appendLine(entry, line, "");
            });
          }
          break;
        }
        case "skills": {
          const lines = t("cliSkillsLines");
          if (Array.isArray(lines)) {
            lines.forEach(function (line) {
              appendLine(entry, line, "");
            });
          }
          break;
        }
        case "education": {
          const lines = t("cliEducationLines");
          if (Array.isArray(lines)) {
            lines.forEach(function (line) {
              appendLine(entry, line, "");
            });
          }
          break;
        }
        case "sports": {
          const lines = t("cliSportsLines");
          if (Array.isArray(lines)) {
            lines.forEach(function (line) {
              appendLine(entry, line, "");
            });
          }
          break;
        }
        case "contact": {
          const lines = t("cliContactLines");
          if (Array.isArray(lines)) {
            lines.forEach(function (line) {
              appendLine(entry, line, "");
            });
          }
          break;
        }
        default: {
          const unknownMsg = t("cliUnknownCmd").replace("{cmd}", trimmed);
          appendLine(entry, unknownMsg, "cli-response-error");
          break;
        }
      }

      outputEl.appendChild(entry);
      outputEl.scrollTop = outputEl.scrollHeight;
    }

    function handleKeyDown(event) {
      if (event.key === "ArrowUp") {
        if (commandHistory.length === 0) {
          return;
        }
        event.preventDefault();
        if (historyCursor > 0) {
          historyCursor -= 1;
        }
        inputEl.value = commandHistory[historyCursor] || "";
      } else if (event.key === "ArrowDown") {
        if (commandHistory.length === 0) {
          return;
        }
        event.preventDefault();
        if (historyCursor < commandHistory.length - 1) {
          historyCursor += 1;
          inputEl.value = commandHistory[historyCursor] || "";
        } else {
          historyCursor = commandHistory.length;
          inputEl.value = "";
        }
      }
    }

    formEl.addEventListener("submit", function (event) {
      event.preventDefault();
      const value = inputEl.value;
      inputEl.value = "";
      executeCommand(value);
    });

    inputEl.addEventListener("keydown", handleKeyDown);

    if (clearBtnEl) {
      clearBtnEl.addEventListener("click", function () {
        clearOutput();
        inputEl.focus();
      });
    }

    chipButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const cmd = btn.getAttribute("data-cmd") || "";
        executeCommand(cmd);
        inputEl.focus();
      });
    });

    resetWithWelcome();

    return {
      SUPPORTED_COMMANDS: SUPPORTED_COMMANDS,
      executeCommand: executeCommand,
      resetWithWelcome: resetWithWelcome
    };
  }

  global.PortfolioCLI = {
    createCLIController: createCLIController
  };
})(window);