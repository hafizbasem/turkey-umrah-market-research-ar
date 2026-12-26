<div align="center">

<img src="docs/assets/hero.svg" alt="Umrah Market Analytics v2.5" width="100%" />


# Umrah Market Analytics (2025–2027)

**Standalone RTL Arabic & English market intelligence dashboard, interactive Package Value Calculator, live SVG seasonal price curve visualizer, Excel CSV exporter & offline-first PWA analyzing the Turkish Umrah travel market.**

[![Live Dashboard](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-0D9488?style=for-the-badge&logo=githubpages&logoColor=white)](https://hafizbasem.github.io/umrah-market-analytics/)
[![CI Validation](https://github.com/hafizbasem/umrah-market-analytics/actions/workflows/ci.yml/badge.svg)](https://github.com/hafizbasem/umrah-market-analytics/actions/workflows/ci.yml)
[![Offline PWA](https://img.shields.io/badge/Mode-Offline_PWA-38BDF8?style=for-the-badge&logo=pwa&logoColor=black)](#features)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

</div>

---

## Features (v2.0 Upgrade)

| Module | Capability |
| :--- | :--- |
| **Market Research Dashboard (`index.html`)** | Interactive exploration of competitive segments, demand cycles, and structured Turkish Umrah market findings (`data/research-data.json`) |
| **Seasonal Price Calendar (`prices.html`)** | Multi-month benchmark pricing & tier explorer backed by `data/market-prices-calendar.json` |
| **Package Value & Price-per-Night Calculator (`analytics-suite.js`)** | Compare duration (`5–30` nights), tier (`Economy / Comfort / Luxury`), room occupancy (`Quad / Triple / Double`), seasonal multiplier, and `USD / SAR / TRY` currency conversion |
| **Live SVG Seasonal Price Visualizer** | Dynamic dark-mode bar chart computed directly from the market price dataset |
| **One-Click Excel UTF-8 CSV Export & Dark Mode** | Export structured market price benchmarks with UTF-8 BOM + instant Dark Mode & `AR / EN` UI controls |
| **Offline-First PWA (`manifest.webmanifest` + `sw.js`)** | Installable on mobile & desktop with Network-First Service Worker caching |

---

## Quick Start

```bash
git clone https://github.com/hafizbasem/umrah-market-analytics.git
cd umrah-market-analytics
python -m http.server 8080
```

Open `http://localhost:8080/` or visit the live site: https://hafizbasem.github.io/umrah-market-analytics/

## License

Released under the [MIT License](LICENSE).
