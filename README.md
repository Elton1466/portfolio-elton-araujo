# Elton Lima Araujo — Engineering Portfolio Website

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=white)](https://gsap.com/)
[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)
[![Accessibility](https://img.shields.io/badge/Accessibility-WCAG_2.1_AA-10B981?style=flat-square)](https://www.w3.org/TR/WCAG21/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

Personal software engineering portfolio showcasing full-stack, data science, systems, and mobile projects with interactive WebGL 3D visuals, WCAG 2.1 AA accessibility, and automated CI/CD deployment.

**Live Site:** [https://portfolio-elton-araujo.vercel.app/](https://portfolio-elton-araujo.vercel.app/)

---

## Architecture & Deployment Flow

```mermaid
flowchart LR
    A[Push to main] --> B[GitHub Actions CI]
    B --> C[HTMLHint Syntax Check]
    C -->|Pass| D[Upload Pages Artifact]
    D --> E[GitHub Pages CDN]
    A -.->|Optional Mirror| F[Vercel Edge Network]
```

## Key Features

- **Zero-Framework Performance:** Semantic HTML5, modular CSS3 design tokens, and deferred ES6+ JavaScript for fast First Contentful Paint.
- **Interactive 3D WebGL Hero:** Mouse-reactive Three.js particle field designed to remain lightweight across desktop and mobile GPUs.
- **Scroll Choreography & Micro-Interactions:** Smooth section reveals powered by GSAP ScrollTrigger and Motion One.
- **Interactive Project Carousels:** Modal project previews with real execution screenshots, arrow/keyboard (`←` / `→`) navigation, and touch swipe support.
- **Accessibility & HCI Rigor:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), keyboard focus rings (`:focus-visible`), ARIA attributes, Light/Dark theme persistence, and mobile-first responsive drawer navigation.

## Repository Structure

```text
portfolio-elton-araujo/
├── .github/
│   └── workflows/
│       └── deploy.yml          # HTMLHint validation + automated GitHub Pages deployment
├── assets/
│   ├── css/style.css           # Design system, layout, responsive & theme rules
│   ├── js/script.js            # Three.js hero, GSAP animations, modals, carousels & theme toggle
│   └── images/                 # Project execution screenshots
├── Dockerfile                  # Lightweight Nginx container for portable static hosting
├── index.html                  # Main semantic entrypoint
├── vercel.json                 # Clean URLs & SPA fallback configuration for Vercel
├── .gitignore
├── LICENSE
└── README.md
```

## Running Locally

### Option 1: Python HTTP Server (No Dependencies)
```bash
git clone https://github.com/Elton1466/portfolio-elton-araujo.git
cd portfolio-elton-araujo
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.

### Option 2: Docker (Nginx)
```bash
docker build -t elton-portfolio .
docker run -p 8080:80 elton-portfolio
```
Open `http://localhost:8080` in your browser.

### HTML Validation
```bash
npx htmlhint index.html
```

## AI Assistance Note

AI coding tools were used as a development assistant during refactoring, accessibility review, documentation, and CI/CD setup. All design decisions, code reviews, and validations were conducted and verified by the author.

## Contact

- **GitHub:** [@Elton1466](https://github.com/Elton1466)
- **LinkedIn:** [Elton Lima Araujo](https://www.linkedin.com/in/elton-lima-araujo/)
- **Email:** [eltonlimaaraujo@outlook.com](mailto:eltonlimaaraujo@outlook.com)

## License

This project is licensed under the [MIT License](LICENSE).
