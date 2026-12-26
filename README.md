<div align="center">

# Turkey Umrah Market Research & Price Explorer (2025–2027)

**Standalone RTL Arabic market intelligence dashboard & interactive seasonal price calendar analyzing the Turkish Umrah travel market.**

[![Live Demo](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-10B981?style=for-the-badge&logo=githubpages&logoColor=white)](https://hafizbasem.github.io/turkey-umrah-market-research-ar/)
[![CI Validation](https://github.com/hafizbasem/turkey-umrah-market-research-ar/actions/workflows/ci.yml/badge.svg)](https://github.com/hafizbasem/turkey-umrah-market-research-ar/actions/workflows/ci.yml)
[![Zero Dependencies](https://img.shields.io/badge/Stack-Vanilla_JS_%2B_JSON-F59E0B?style=for-the-badge&logo=javascript&logoColor=black)](#project-structure)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

</div>

---

## Overview

**مرصد أبحاث سوق العمرة التركي (2025–2027)** is an independent, zero-dependency Arabic (`dir="rtl"`) web dashboard presenting structured research, competitive segmentation, and a seasonal price calendar for the Turkish Umrah travel market.

### Key Features

- **Market Research Dashboard ([`index.html`](index.html)):** Interactive exploration of market trends, seasonal demand cycles, package structures, and structured research findings loaded from `data/research-data.json`.
- **Interactive Price Calendar ([`prices.html`](prices.html)):** Multi-month pricing benchmarks and tier comparisons backed by `data/market-prices-calendar.json`.
- **Mobile-First RTL Typography:** Crafted with `Cairo` and `IBM Plex Sans Arabic` for high readability across mobile and desktop screens.
- **Zero Build Step:** Pure HTML5, CSS3, and modular JavaScript — ready for instant static hosting on GitHub Pages, Cloudflare Pages, or Vercel.

---

## Quick Start

```bash
git clone https://github.com/hafizbasem/turkey-umrah-market-research-ar.git
cd turkey-umrah-market-research-ar

# Serve locally
python -m http.server 8080
```

Open `http://localhost:8080/` for the research dashboard or `http://localhost:8080/prices.html` for the seasonal price calendar.

---

## Project Structure

```text
turkey-umrah-market-research-ar/
├── index.html                        # Primary Arabic market research dashboard
├── prices.html                       # Interactive seasonal price calendar
├── app.js & styles.css               # Dashboard controller & RTL design system
├── prices.js & prices.css            # Price explorer logic & styling
├── data/
│   ├── research-data.json            # Structured market research dataset
│   └── market-prices-calendar.json   # Seasonal pricing benchmark dataset
└── .github/workflows/ci.yml          # Automated JSON & static asset integrity check
```

---

## Contributing & Security

- Please review [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.
- Report any concerns privately via [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).
