/* Umrah Market Analytics v2.0 — Value Calculator, Live Price Curve, Export & PWA Suite */
(function () {
  "use strict";

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  const RATES = { USD: 1, SAR: 3.75, TRY: 36.5 };
  const SEASON_MULT = { standard: 1.0, mid: 1.18, rajab_shaban: 1.32, ramadan: 1.75 };
  const ROOM_MULT = { quad: 1.0, triple: 1.12, double: 1.28 };
  const TIER_BASE_NIGHT = { economy: 88, comfort: 118, luxury: 185 };

  let lang = "ar";
  let priceCalendarData = null;

  const I18N = {
    ar: {
      calcBtn: "حاسبة القيمة والأسعار",
      csvBtn: "تصدير CSV",
      themeBtn: "الوضع الداكن",
      langBtn: "EN",
      title: "حاسبة القيمة الفندقية ومنحنى الأسعار الموسمي (2025–2027)",
      nights: "عدد الليالي",
      tier: "فئة البرنامج",
      room: "نوع الغرفة",
      season: "الموسم",
      currency: "العملة",
      totalPkg: "التكلفة التقديرية للبرنامج",
      perNight: "متوسط الليلة الواحدة",
      valueIdx: "مؤشر القيمة مقابل السعر",
      chartTitle: "منحنى متوسط الأسعار الموسمية (USD)",
      close: "إغلاق"
    },
    en: {
      calcBtn: "Value & Price Calc",
      csvBtn: "Export CSV",
      themeBtn: "Dark Mode",
      langBtn: "عربي",
      title: "Umrah Package Value Calculator & Seasonal Curve (2025–2027)",
      nights: "Nights",
      tier: "Program Tier",
      room: "Occupancy",
      season: "Season",
      currency: "Currency",
      totalPkg: "Estimated Package Cost",
      perNight: "Effective Cost / Night",
      valueIdx: "Value Score",
      chartTitle: "Seasonal Benchmark Price Curve (USD)",
      close: "Close"
    }
  };

  async function loadPricesDataset() {
    if (priceCalendarData) return priceCalendarData;
    try {
      const res = await fetch("./data/market-prices-calendar.json");
      if (res.ok) priceCalendarData = await res.json();
    } catch {
      priceCalendarData = null;
    }
    return priceCalendarData;
  }

  function extractMonthlyAverages(dataset) {
    const fallback = [
      { label: "Jan", price: 1320 },
      { label: "Feb", price: 1410 },
      { label: "Mar", price: 2150 },
      { label: "Apr", price: 1580 },
      { label: "Jul", price: 1290 },
      { label: "Sep", price: 1240 },
      { label: "Nov", price: 1360 },
      { label: "Dec", price: 1490 }
    ];
    if (!dataset) return fallback;
    try {
      const buckets = {};
      const scan = (node) => {
        if (!node) return;
        if (Array.isArray(node)) {
          node.forEach(scan);
        } else if (typeof node === "object") {
          const m = node.month || node.month_ar || node.season;
          const p = Number(node.price_usd || node.avg_usd || node.price || node.min_usd || 0);
          if (m && p > 400 && p < 9000) {
            const key = String(m).slice(0, 14);
            buckets[key] = buckets[key] || [];
            buckets[key].push(p);
          }
          Object.values(node).forEach(scan);
        }
      };
      scan(dataset);
      const keys = Object.keys(buckets).slice(0, 10);
      if (keys.length >= 3) {
        return keys.map((k) => ({
          label: k,
          price: Math.round(buckets[k].reduce((a, b) => a + b, 0) / buckets[k].length)
        }));
      }
    } catch {
      return fallback;
    }
    return fallback;
  }

  function buildSvgBarChart(points) {
    const w = 780;
    const h = 190;
    const maxP = Math.max(...points.map((p) => p.price), 1000);
    const barW = Math.floor((w - 40) / points.length) - 10;
    const bars = points
      .map((pt, i) => {
        const bh = Math.max(12, Math.round((pt.price / maxP) * (h - 56)));
        const x = 22 + i * (barW + 10);
        const y = h - 30 - bh;
        return `<g>
          <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="6" fill="url(#umaBar)" />
          <text x="${x + barW / 2}" y="${y - 6}" fill="#7dd3fc" font-size="11" text-anchor="middle">$${pt.price}</text>
          <text x="${x + barW / 2}" y="${h - 10}" fill="#94a3b8" font-size="10.5" text-anchor="middle">${pt.label}</text>
        </g>`;
      })
      .join("");
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="umaBar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#0d9488" />
        </linearGradient>
      </defs>
      ${bars}
    </svg>`;
  }

  async function exportCsvReport() {
    const data = await loadPricesDataset();
    const rows = extractMonthlyAverages(data);
    const csv = ["\uFEFFPeriod,AveragePriceUSD"]
      .concat(rows.map((r) => `"${String(r.label).replace(/"/g, '""')}",${r.price}`))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `umrah-market-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function mountSuite() {
    const bar = document.createElement("div");
    bar.className = "uma-fab-bar";
    bar.id = "umaFabBar";

    const backdrop = document.createElement("div");
    backdrop.className = "uma-modal-backdrop";
    backdrop.id = "umaModalBackdrop";

    function renderBar() {
      const t = I18N[lang];
      bar.innerHTML = `
        <button class="uma-btn primary" id="umaOpenCalc">${t.calcBtn}</button>
        <button class="uma-btn" id="umaExportCsv">${t.csvBtn}</button>
        <button class="uma-btn" id="umaToggleTheme">${t.themeBtn}</button>
        <button class="uma-btn" id="umaToggleLang">${t.langBtn}</button>
      `;
      bar.querySelector("#umaOpenCalc").addEventListener("click", openModal);
      bar.querySelector("#umaExportCsv").addEventListener("click", exportCsvReport);
      bar.querySelector("#umaToggleTheme").addEventListener("click", () => {
        document.documentElement.classList.toggle("uma-dark-override");
      });
      bar.querySelector("#umaToggleLang").addEventListener("click", () => {
        lang = lang === "ar" ? "en" : "ar";
        renderBar();
        if (backdrop.classList.contains("open")) renderModal();
      });
    }

    async function renderModal() {
      const t = I18N[lang];
      const dataset = await loadPricesDataset();
      const chartPoints = extractMonthlyAverages(dataset);
      backdrop.innerHTML = `
        <div class="uma-modal" dir="${lang === "ar" ? "rtl" : "ltr"}">
          <div class="uma-modal-head">
            <h3 style="margin:0;font-size:17px;">${t.title}</h3>
            <button class="uma-btn" id="umaClose">${t.close}</button>
          </div>
          <div class="uma-grid">
            <div class="uma-field">
              <label>${t.nights}</label>
              <input id="umaNights" type="number" min="5" max="30" value="14" />
            </div>
            <div class="uma-field">
              <label>${t.tier}</label>
              <select id="umaTier">
                <option value="economy">Economy (3-4★)</option>
                <option value="comfort" selected>Comfort (4-5★ Shuttle/Close)</option>
                <option value="luxury">Luxury (5★ Haram View)</option>
              </select>
            </div>
            <div class="uma-field">
              <label>${t.room}</label>
              <select id="umaRoom">
                <option value="quad" selected>4-Bed (Quad)</option>
                <option value="triple">3-Bed (Triple)</option>
                <option value="double">2-Bed (Double)</option>
              </select>
            </div>
            <div class="uma-field">
              <label>${t.season}</label>
              <select id="umaSeason">
                <option value="standard" selected>Standard Season</option>
                <option value="mid">School Break / Mid</option>
                <option value="rajab_shaban">Rajab / Shaban</option>
                <option value="ramadan">Ramadan Peak</option>
              </select>
            </div>
            <div class="uma-field">
              <label>${t.currency}</label>
              <select id="umaCurrency">
                <option value="USD" selected>USD ($)</option>
                <option value="SAR">SAR (﷼)</option>
                <option value="TRY">TRY (₺)</option>
              </select>
            </div>
          </div>
          <div class="uma-kpi-row">
            <div class="uma-kpi"><span>${t.totalPkg}</span><strong id="umaTotal">—</strong></div>
            <div class="uma-kpi"><span>${t.perNight}</span><strong id="umaPerNight">—</strong></div>
            <div class="uma-kpi"><span>${t.valueIdx}</span><strong id="umaValueIdx">—</strong></div>
          </div>
          <div class="uma-chart-box">
            <div style="font-size:12.5px;color:#94a3b8;margin-bottom:8px;">${t.chartTitle}</div>
            ${buildSvgBarChart(chartPoints)}
          </div>
        </div>
      `;

      const recompute = () => {
        const nights = Math.max(5, Math.min(30, Number(backdrop.querySelector("#umaNights").value) || 14));
        const tier = backdrop.querySelector("#umaTier").value;
        const room = backdrop.querySelector("#umaRoom").value;
        const season = backdrop.querySelector("#umaSeason").value;
        const cur = backdrop.querySelector("#umaCurrency").value;
        const flightBase = 480;
        const totalUsd = Math.round(
          flightBase + nights * TIER_BASE_NIGHT[tier] * ROOM_MULT[room] * SEASON_MULT[season]
        );
        const perNightUsd = Math.round(totalUsd / nights);
        const rate = RATES[cur] || 1;
        const sym = cur === "USD" ? "$" : cur === "SAR" ? "SAR " : "₺";
        const score = Math.max(55, Math.min(98, Math.round(115 - perNightUsd / 6)));
        backdrop.querySelector("#umaTotal").textContent = `${sym}${Math.round(totalUsd * rate).toLocaleString()}`;
        backdrop.querySelector("#umaPerNight").textContent = `${sym}${Math.round(perNightUsd * rate).toLocaleString()}`;
        backdrop.querySelector("#umaValueIdx").textContent = `${score} / 100`;
      };

      backdrop.querySelectorAll("input,select").forEach((el) => el.addEventListener("input", recompute));
      backdrop.querySelector("#umaClose").addEventListener("click", () => backdrop.classList.remove("open"));
      recompute();
    }

    function openModal() {
      backdrop.classList.add("open");
      renderModal();
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });

    renderBar();
    document.body.appendChild(bar);
    document.body.appendChild(backdrop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSuite);
  } else {
    mountSuite();
  }
})();
