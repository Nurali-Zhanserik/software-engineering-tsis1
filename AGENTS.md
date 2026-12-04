# AGENTS.md — Repository & AI Engineering Guidelines

## 1. Project Scope
- **Deliverable:** Static, responsive, trilingual (**Kazakh `kk`**, **Russian `ru`**, **English `en`**) personal cybersecurity and software engineering portfolio for **Nurali Zhanserikuly**.
- **Target Hosting:** InfinityFree static HTTPS hosting at `https://nuranevertaken.freedev.app` (deployed via `htdocs/`).
- **Verified Factual Boundaries:**
  - **Education:** Kazakh-British Technical University (KBTU), 3rd-year undergraduate in Information Technology & Cybersecurity (2024–Present); Bilim Innovation Lyceum, Almaty (2019–2024).
  - **Career Goal:** Cybersecurity Specialist (defensive security, SOC operations, digital forensics, cryptography).
  - **Coursework, Labs & Projects:** *Digital Forensics*, *Applied Cryptography* (explicitly labeled as *Upcoming Next Semester*), *Security of Operating Systems & Computer Networks*, *Defensive Security Labs (TryHackMe & Student CTFs)*, and *Lab Equipment Checkout Availability Checker*.
  - **Extracurriculars:** Amateur league football (*Player of the Tournament* award), basketball, and skiing.
  - **Public Links:** GitHub (`https://github.com/Nurali-Zhanserik`) and LinkedIn (`https://www.linkedin.com/in/nurali-zhanserikuly-902563412`).
- **Out of Scope:** Backend servers, authentication/login pages, databases, third-party API keys, student IDs, phone numbers, home addresses, academic grades/GPA, and fabricated experience.

## 2. Commands & Workflow
- **Local Preview:** Open `index.html` directly in a desktop or mobile browser (zero build or bundler step required).
- **Automated Verification (when `tests/verify.mjs` is present):**
  ```bash
  node tests/verify.mjs
  ```
- **Version Control (Incremental Commits):**
  ```bash
  git status
  git add .
  git commit -m "<type>: <concise description>"
  git push origin main
  ```
- **Production Deployment (`InfinityFree htdocs/`):** Upload only `index.html`, `css/`, and `js/` to the server's `htdocs/` directory; keep `README.md`, `AGENTS.md`, `LICENSE`, `docs/`, and `tests/` in GitHub only.

## 3. Architecture & Coding Conventions
- **File Layout:**
  - `index.html` — Semantic HTML5 (`UTF-8`), ARIA landmarks, restrictive Content Security Policy (`CSP`), modal dialog, and CLI container.
  - `css/styles.css` — Mobile-first responsive CSS (`360px` to `1440px+`) with Dark/Light CSS custom properties and `>= 44x44px` mobile touch targets.
  - `js/i18n.js` — Complete `kk`, `ru`, and `en` translation dictionaries with full key parity.
  - `js/data.js` — Localized metadata for coursework, defensive labs, and projects.
  - `js/cli.js` — Read-only browser CLI (`whoami`, `skills`, `education`, `sports`, `contact`, `help`, `clear`) with command history (`ArrowUp`/`ArrowDown`).
  - `js/modal.js` — Accessible detail modal with `Tab` focus trapping, `Escape` closing, and focus restoration.
  - `js/main.js` — Language switcher (`<html lang="kk|ru|en">`), Dark/Light theme toggle, category filter, mobile drawer, and client-side contact form validator (`mailto:` fallback).
- **Security & DOM Rules:**
  - Use `document.createElement()` and `.textContent` (or `document.createTextNode()`) for all dynamic strings and CLI output; avoid `innerHTML` with user-controlled input.
  - Add `rel="noopener noreferrer"` to all external links (`target="_blank"`).
  - Wrap `localStorage` reads/writes (`preferred_lang`, `preferred_theme`) in `try/catch` blocks so private-browsing restrictions fail gracefully.
  - Omit all personal identifiers and hosting credentials from every tracked file.

## 4. Acceptance Criteria Checklist
- **AC-01 (Trilingual Parity):** Switching between `ҚАЗ`, `РУС`, and `ENG` updates all visible UI text, modals, CLI outputs, validation messages, and `<html lang>` without page reload or broken Kazakh Cyrillic glyphs (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`).
- **AC-02 (Filter & Modals):** Category filters (`All`, `Coursework`, `Defensive Labs`, `Projects`) update cards immediately, *Applied Cryptography* displays its upcoming badge, and modals trap keyboard focus and close via button, backdrop, or `Escape`.
- **AC-03 (XSS-Safe CLI):** All supported commands return localized plain-text output, `clear` resets the terminal buffer, and raw HTML/script input renders strictly as inert text.
- **AC-04 (Truthfulness & Privacy):** Only verified academic, project, and sports facts appear on the site, accompanied by a visible privacy notice and zero sensitive PII.
- **AC-05 (Theme & Responsiveness):** Dark and Light modes maintain WCAG AA contrast and render without horizontal overflow from `360px` mobile to `1440px+` desktop viewports.
- **AC-06 (Contact & External Links):** Contact form validation catches empty/invalid fields with localized messages, valid submissions trigger a `mailto:` handoff, and external profile links open safely.