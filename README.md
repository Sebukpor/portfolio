# Divine Sebukpor — Portfolio

Personal portfolio of **Divine Sebukpor** — AI Founder, Healthcare Innovator, and Research Scientist.

**Live site:** [divine.dasmedhub.com](https://divine.dasmedhub.com/)

## About

A fast, accessible, single-page portfolio showcasing AI-powered healthcare projects, research, publications, and the venture [DAS MedHub](https://www.dasmedhub.com/).

## Design

- **Editorial design system** — Fraunces (display serif) + Inter (body), deep-teal accent palette
- **Dual theme** — light and dark modes driven by CSS custom properties, with a persisted toggle and system-preference fallback
- **Fully responsive** — from 360px phones to wide desktops
- **Accessible** — semantic landmarks, keyboard-friendly navigation, `prefers-reduced-motion` support, visible focus states
- **Zero dependencies** — vanilla HTML/CSS/JS, no frameworks or icon libraries (inline SVG sprite)
- **Progressive enhancement** — content is fully readable without JavaScript (native `<details>`, CSS-only interactions)

## Structure

```
├── index.html   # Content + semantic markup + SVG icon sprite
├── style.css    # Design tokens, components, themes, responsive rules
├── app.js       # Theme, nav, scrollspy, reveals, filters, form
├── images/      # Portrait, project and platform images
└── CNAME        # Custom domain (GitHub Pages)
```

## Sections

Hero · About · Experience · Projects (filterable) · Research · Awards · Speaking · Education · Publications · Writing · DAS MedHub · Contact

## Development

The site is served by GitHub Pages from the `main` branch. To preview locally:

```bash
# any static server works, e.g.
python3 -m http.server 8000
# then open http://localhost:8000
```

## Contact

- Email: [divinesebukpor@gmail.com](mailto:divinesebukpor@gmail.com)
- LinkedIn: [Divine Sebukpor](https://www.linkedin.com/in/divine-sebukpor-344a19227/)
- GitHub: [@Sebukpor](https://github.com/Sebukpor)

---

© Divine Sebukpor. All rights reserved.
