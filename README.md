# TRB Physics

Free, exam-focused study platform for **Tamil Nadu PG TRB (Post Graduate Teacher Recruitment Board)** aspirants, covering **PG TRB Physics**, **Educational Psychology**, **General Knowledge**, and the **Tamil Language Eligibility Test**.

- **Repository:** https://github.com/kalai427/trbphysics
- **Target Domain:** https://trbphysics.in
- **Tech Stack:** Static HTML5, CSS3, Vanilla JavaScript, MathJax 3

---

## 📚 Curriculum & Sections

The repository contains **364 HTML pages** organized across all PG TRB exam components:

### 1. PG TRB Physics (`pg-trb/` — 137 HTML files)
Complete coverage across all 10 syllabus units, plus formula cheat sheets, study plans, and quizzes:

| Unit | Folder | Topic Coverage |
|---|---|---|
| **Unit I** | `pg-trb/unit-1-mathematical-physics/` | Vector calculus, differential equations, complex variables, special functions, Fourier series & transforms |
| **Unit II** | `pg-trb/unit-2-classical-mechanics/` | Constraints, generalized coordinates, Lagrangian & Hamiltonian mechanics, rigid body dynamics, special relativity |
| **Unit III** | `pg-trb/unit-3-electromagnetic-theory/` | Electrostatics, magnetostatics, Maxwell's equations, electromagnetic waves, waveguides |
| **Unit IV** | `pg-trb/unit-4-quantum-mechanics/` | Wave mechanics, operators, perturbation theory, angular momentum, scattering, relativistic QM |
| **Unit V** | `pg-trb/unit-5-thermodynamics/` | Laws of thermodynamics, kinetic theory, ensembles, quantum statistics |
| **Unit VI** | `pg-trb/unit-6-atomic-physics/` | Hydrogen spectrum, spin-orbit coupling, Zeeman & Stark effects, molecular spectroscopy, NMR/ESR |
| **Unit VII** | `pg-trb/unit-7-solid-state/` | Crystal structure, X-ray diffraction, lattice dynamics, band theory, superconductivity |
| **Unit VIII** | `pg-trb/unit-8-nuclear-physics/` | Nuclear properties, radioactive decay, nuclear models, reactions, elementary particles |
| **Unit IX** | `pg-trb/unit-9-electronics/` | Semiconductors, diodes, BJTs, operational amplifiers, oscillators, digital circuits |
| **Unit X** | `pg-trb/unit-10-experimental/` | Error analysis, vacuum & low-temperature techniques, detectors, instrumentation |
| **Practice** | `pg-trb/exam-engine/` | Interactive timed mock exam engine (`index.html`, `exam.html`) and unit quizzes (`quiz.html`, `mock-quiz.html`) |

### 2. Educational Psychology (`edu-psychology/` — 91 HTML files)
PG TRB Paper II coverage across 10 units (perspectives of education, learning theories, childhood & adolescence, intelligence & personality, evaluation, curriculum, and instructional technology).

### 3. General Knowledge (`general-knowledge/` — 86 HTML files)
10-unit GK preparation covering History of India & Tamil Nadu, Indian Polity, Geography, General Science, Current Affairs, Indian Economy, Science & Technology, Aptitude & Mental Ability, and Abbreviations.

### 4. Tamil Language Eligibility Test (`tamil-eligibility/` — 39 HTML files)
Compulsory qualifying test study materials across 7 units, along with the official syllabus PDF in `syllabus/tamil-eligibility-syllabus.pdf`.

### 5. Resources (`resources/` & root pages)
- `resources/formula-sheet.html` — Consolidated formula reference
- `resources/previous-papers.html` — Previous-year question paper practice
- `sitemap.html` & `sitemap.xml` — Full site navigation and XML sitemap

---

## ✨ Key Features

- **MathJax 3 Integration:** Renders inline and display physics equations cleanly with horizontal scroll support on narrow viewports.
- **Instant Client-Side Search:** Navbar search bar (`js/search.js` + `css/search.css`) searches across topics, formulas, and units using `pg-trb/search-index.json`.
- **Light & Dark Mode:** Persistent theme switcher (`js/darkmode.js` + `css/darkmode.css`) respecting `prefers-color-scheme`.
- **Responsive Mobile & Desktop UI:** Adaptive single-row mobile header with slide-down navigation drawer, inline course accordion, and touch-scrollable tables.
- **Revision & Print Support:** Topic pages include structured summaries, mnemonics, exam-trap callouts, and print-friendly revision sheets.

---

## 🗂️ Repository Structure

```text
trbphysics/
├── index.html                  # Main landing page
├── about.html                  # About TRB Physics
├── contact.html                # Contact page
├── resources.html              # Resources hub
├── privacy-policy.html         # Privacy policy
├── terms-of-service.html       # Terms of service
├── sitemap.html / sitemap.xml  # HTML & XML sitemaps
├── robots.txt                  # Search engine crawler rules
├── LAUNCH-CHECKLIST.md         # Pre-launch & deployment checklist
├── assets/                     # Icons & OpenGraph banner (favicon.svg, og-banner.png)
├── css/                        # Global, section, topic, dark-mode, search & responsive stylesheets
├── js/                         # Navigation, dark mode, topic page interactivity & search scripts
├── pg-trb/                     # PG TRB Physics units (1–10) & exam engine
├── edu-psychology/             # Educational Psychology modules
├── general-knowledge/          # General Knowledge modules
├── tamil-eligibility/          # Tamil Language Eligibility Test modules
├── physics/                    # Additional physics unit materials
├── resources/                  # Formula sheet & previous papers
└── syllabus/                   # Official syllabus PDFs
```

---

## 🚀 Running Locally

Because this is a pure static site, no build step or package installation is required. Run any static HTTP server from the repository root:

```bash
python -m http.server 8080
```

Then open http://localhost:8080/ in your browser.

---

## 🌐 Deployment

This site can be deployed directly to any static hosting provider:

- **GitHub Pages:** Enable **Settings → Pages → Deploy from branch (`main` / `/ (root)`)**.
- **Netlify / Cloudflare Pages:** Connect this repository with no build command and publish directory `.`.

See [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) for custom domain DNS and post-launch configuration steps.

---

## 📬 Contact

- **Email:** `contact@trbphysics.in`
