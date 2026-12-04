# Trilingual Personal Portfolio — Nurali Zhanserikuly

A static, responsive, trilingual (**Kazakh**, **Russian**, and **English**) personal cybersecurity and software engineering portfolio built for **Software Engineering — TSIS #01** and deployed over HTTPS on InfinityFree.

- **Live Website:** [https://nuranevertaken.freedev.app](https://nuranevertaken.freedev.app)
- **Repository:** [https://github.com/Nurali-Zhanserik/software-engineering-tsis1](https://github.com/Nurali-Zhanserik/software-engineering-tsis1)
- **License:** MIT (`LICENSE`)

## Key Features
- **Zero-Reload Trilingual Engine (`kk` / `ru` / `en`):** Instant switching across all UI sections, modals, CLI outputs, validation errors, and `<html lang="...">` with `UTF-8` Kazakh Cyrillic support.
- **Academic & Technical Portfolio:** Chronological timeline (KBTU 3rd-year IT & Cybersecurity; Bilim Innovation Lyceum, Almaty, 2019–2024) and filterable coursework, defensive labs, and projects with accessible detail modals.
- **Interactive Browser CLI Terminal:** Supports `whoami`, `skills`, `education`, `sports`, `contact`, `help`, and `clear` with command history (`ArrowUp`/`ArrowDown`) and XSS-safe `.textContent` rendering.
- **Responsive & Accessible UI:** Dark/Light theme toggle (`localStorage`), mobile navigation drawer, keyboard focus trapping in modals, and a Content Security Policy (`CSP`).

## Repository Structure
```text
software-engineering-tsis1/
├── index.html                   # Semantic HTML5 entry point (UTF-8 + CSP)
├── README.md                    # Project documentation and run instructions
├── AGENTS.md                    # Repository rules and AI collaboration guardrails
├── LICENSE                      # MIT License
├── css/
│   └── styles.css               # Responsive styles and Dark/Light theme variables
├── js/
│   ├── i18n.js                  # Kazakh, Russian, and English translation dictionaries
│   ├── data.js                  # Structured coursework, defensive labs, and projects data
│   ├── cli.js                   # Interactive CLI terminal parser and safe DOM renderer
│   ├── modal.js                 # Accessible detail modal controller with focus trap
│   └── main.js                  # Language switcher, theme toggle, filters, and form validation
└── docs/
    ├── sequence-diagram.mmd     # Editable Mermaid sequence diagram
    └── component-diagram.mmd    # Editable Mermaid component architecture diagram