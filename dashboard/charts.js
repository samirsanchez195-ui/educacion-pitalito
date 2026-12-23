/* =====================================================================
   Pitalito Lee y Aprende — Motor de visualizaciones SVG puras (Offline)
   ===================================================================== */

window.Charts = (function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatCOPShort(m) {
    return "$" + m + "M";
  }

  function bindTooltips(container) {
    const tip = document.getElementById("chartTooltip");
    if (!tip || !container) return;
    container.querySelectorAll("[data-tip]").forEach(el => {
      el.addEventListener("mouseenter", () => {
        tip.innerHTML = el.getAttribute("data-tip");
        tip.classList.remove("hidden");
      });
      el.addEventListener("mousemove", e => {
        const pad = 14;
        let x = e.clientX + pad;
        let y = e.clientY + pad;
        if (x + 270 > window.innerWidth) x = e.clientX - 270;
        if (y + 100 > window.innerHeight) y = e.clientY - 90;
        tip.style.left = x + "px";
        tip.style.top = y + "px";
      });
      el.addEventListener("mouseleave", () => tip.classList.add("hidden"));
    });
  }

  /* 1. Donut / Ring Chart */
  function donut(segments, options = {}) {
    const size = options.size || 190;
    const stroke = options.stroke || 26;
    const r = (size - stroke) / 2;
    const cx = size / 2;
    const cy = size / 2;
    const circ = 2 * Math.PI * r;
    const total = segments.reduce((a, b) => a + b.value, 0) || 1;
    let offset = 0;

    const arcs = segments.map(s => {
      const frac = s.value / total;
      const len = frac * circ;
      const tip = esc(`<strong>${s.label}</strong><br>${s.value.toLocaleString("es-CO")} (${(frac * 100).toFixed(1)}%)`);
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}"
        stroke-dasharray="${Math.max(len - 1.5, 0)} ${circ}" stroke-dashoffset="${-offset}"
        transform="rotate(-90 ${cx} ${cy})" data-tip="${tip}" style="cursor:pointer;transition:opacity 0.15s;" />`;
      offset += len;
      return el;
    }).join("");

    const centerTop = options.centerValue != null ? options.centerValue : total.toLocaleString("es-CO");
    const centerSub = options.centerLabel || "Total";

    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${esc(centerSub)}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#EAEFE9" stroke-width="${stroke}" />
      ${arcs}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#16211D">${esc(centerTop)}</text>
      <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#687870">${esc(centerSub)}</text>
    </svg>`;
  }

  /* 2. Grouped Vertical Bar Chart (Escenarios / Urbano vs Rural) */
  function groupedBar(categories, series, options = {}) {
    const height = options.height || 268;
    const margin = { top: 22, right: 16, bottom: 58, left: 50 };
    const width = options.width || 680;
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const maxVal = options.maxVal || Math.max(
      ...categories.flatMap((_, ci) => series.map(s => s.values[ci] || 0)),
      1
    ) * 1.12;

    const ticks = 4;
    const grid = [];
    for (let i = 0; i <= ticks; i++) {
      const v = (maxVal / ticks) * i;
      const y = margin.top + innerH - (v / maxVal) * innerH;
      const label = options.unit === "M" ? "$" + Math.round(v) + "M" : (options.unit === "%" ? Math.round(v) + "%" : Math.round(v));
      grid.push(`<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="#E6EBE5" stroke-dasharray="${i === 0 ? "0" : "3 3"}" />`);
      grid.push(`<text x="${margin.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#687870">${label}</text>`);
    }

    const groupW = innerW / categories.length;
    const barGap = 4;
    const groupPad = Math.max(groupW * 0.22, 8);
    const barW = Math.max((groupW - groupPad * 2 - barGap * (series.length - 1)) / series.length, 6);

    function splitTwoLines(text) {
      if (text.length <= 12) return [text];
      const words = text.split(" ");
      if (words.length === 1) return [text];
      let l1 = words[0];
      let i = 1;
      while (i < words.length && (l1 + " " + words[i]).length <= 13) {
        l1 += " " + words[i];
        i++;
      }
      const l2 = words.slice(i).join(" ");
      return l2 ? [l1, l2.length > 14 ? l2.slice(0, 13) + "…" : l2] : [l1];
    }

    const bars = categories.map((cat, ci) => {
      const gx = margin.left + ci * groupW;
      const rects = series.map((s, si) => {
        const val = s.values[ci] || 0;
        const bh = Math.max((val / maxVal) * innerH, 0);
        const bx = gx + groupPad + si * (barW + barGap);
        const by = margin.top + innerH - bh;
        const valTxt = options.unit === "M" ? formatCOPShort(val) : (val + (options.unit || ""));
        const tip = esc(`<strong>${cat}</strong><br>${s.name}: <strong>${valTxt}</strong>`);
        return `<rect x="${bx}" y="${by}" width="${barW}" height="${bh}" rx="4" fill="${s.color}" opacity="${s.active === false ? 0.4 : 1}" data-tip="${tip}" style="cursor:pointer;" />`;
      }).join("");

      const lines = splitTwoLines(cat);
      const lbl = lines.map((ln, li) =>
        `<text x="${gx + groupW / 2}" y="${height - margin.bottom + 18 + li * 13}" text-anchor="middle" font-size="10.8" fill="#43524B" font-weight="600">${esc(ln)}</text>`
      ).join("");
      return rects + lbl;
    }).join("");

    const legend = series.map(s =>
      `<span style="display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:#43524B;font-weight:600;">
        <span style="width:10px;height:10px;border-radius:3px;background:${s.color};display:inline-block;"></span>${esc(s.name)}
      </span>`
    ).join("");

    return `<div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:8px;justify-content:flex-end;">${legend}</div>
      <svg viewBox="0 0 ${width} ${height}" width="100%" style="display:block;max-height:${height}px;" role="img">
        ${grid.join("")}
        ${bars}
      </svg>
    </div>`;
  }

  /* 3. Horizontal Bar Chart (Equipo / Costos) */
  function horizontalBars(items, options = {}) {
    const maxVal = Math.max(...items.map(i => i.value), 1);
    const fmt = options.format || (v => "$" + (v / 1000000).toFixed(1) + "M");
    return `<div style="display:flex;flex-direction:column;gap:10px;">
      ${items.map(it => {
        const pct = (it.value / maxVal) * 100;
        const tip = esc(`<strong>${it.label}</strong>${it.sub ? "<br>" + it.sub : ""}<br>Valor: <strong>${fmt(it.value)}</strong>`);
        return `<div data-tip="${tip}" style="cursor:pointer;">
          <div style="display:flex;justify-content:space-between;gap:10px;font-size:12.2px;margin-bottom:4px;">
            <span style="font-weight:600;color:#16211D;">${esc(it.label)} <span style="font-weight:400;color:#687870;">${it.tag ? "· " + esc(it.tag) : ""}</span></span>
            <span style="font-weight:700;color:#0F4C3A;font-variant-numeric:tabular-nums;white-space:nowrap;">${fmt(it.value)}</span>
          </div>
          <div style="height:10px;background:#ECEFE9;border-radius:99px;overflow:hidden;">
            <div style="height:100%;width:${pct.toFixed(1)}%;background:${it.color || "#0F4C3A"};border-radius:99px;"></div>
          </div>
        </div>`;
      }).join("")}
    </div>`;
  }

  /* 4. Dual Line Trend Chart (Demo M0 -> M3) */
  function lineTrend(labels, series, options = {}) {
    const width = options.width || 560;
    const height = options.height || 210;
    const margin = { top: 20, right: 20, bottom: 32, left: 42 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const maxVal = options.maxVal || 100;
    const minVal = options.minVal || 0;

    const xOf = i => margin.left + (labels.length > 1 ? (i / (labels.length - 1)) * innerW : innerW / 2);
    const yOf = v => margin.top + innerH - ((v - minVal) / (maxVal - minVal || 1)) * innerH;

    const grid = [0, 25, 50, 75, 100].filter(v => v >= minVal && v <= maxVal).map(v => {
      const y = yOf(v);
      return `<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="#E6EBE5" stroke-dasharray="3 3" />
        <text x="${margin.left - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#687870">${v}${options.unit || ""}</text>`;
    }).join("");

    const xLabels = labels.map((l, i) =>
      `<text x="${xOf(i)}" y="${height - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#43524B">${esc(l)}</text>`
    ).join("");

    const lines = series.map(s => {
      const pts = s.values.map((v, i) => v == null ? null : { x: xOf(i), y: yOf(v), v, label: labels[i] }).filter(Boolean);
      const d = pts.map((p, i) => (i === 0 ? "M" : "L") + p.x + " " + p.y).join(" ");
      const dots = pts.map(p =>
        `<circle cx="${p.x}" cy="${p.y}" r="5" fill="#fff" stroke="${s.color}" stroke-width="2.5"
          data-tip="${esc(`<strong>${s.name}</strong> (${p.label})<br>Valor ilustrativo: <strong>${p.v}${options.unit || ""}</strong>`)}" style="cursor:pointer;" />`
      ).join("");
      return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />${dots}`;
    }).join("");

    const legend = series.map(s =>
      `<span style="display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:#43524B;font-weight:600;">
        <span style="width:12px;height:3px;border-radius:2px;background:${s.color};display:inline-block;"></span>${esc(s.name)}
      </span>`
    ).join("");

    return `<div>
      <div style="display:flex;gap:14px;margin-bottom:6px;justify-content:flex-end;">${legend}</div>
      <svg viewBox="0 0 ${width} ${height}" width="100%" style="display:block;max-height:${height}px;" role="img">
        ${grid}${xLabels}${lines}
      </svg>
    </div>`;
  }

  /* 5. Stacked 100% Horizontal Bar (Niveles de desarrollo lector) */
  function stackedBar100(label, segments) {
    const total = segments.reduce((a, b) => a + b.value, 0) || 1;
    return `<div style="margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:5px;color:#16211D;">
        <span>${esc(label)}</span>
        <span style="color:#687870;font-weight:500;">Distribución ilustrativa (100%)</span>
      </div>
      <div style="display:flex;height:28px;border-radius:8px;overflow:hidden;border:1px solid rgba(0,0,0,0.06);">
        ${segments.map(s => {
          const pct = (s.value / total) * 100;
          const tip = esc(`<strong>${label} — ${s.label}</strong><br>${pct.toFixed(0)}% (simulado)`);
          return `<div data-tip="${tip}" style="width:${pct}%;background:${s.color};color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;cursor:pointer;">
            ${pct >= 11 ? Math.round(pct) + "%" : ""}
          </div>`;
        }).join("")}
      </div>
    </div>`;
  }

  /* 6. Schematic Territorial Map of Pitalito (pág. 4–5) */
  function territoryMap(territories, selectedId) {
    const cab = territories.find(t => t.id === "cabecera");
    const links = territories.filter(t => t.id !== "cabecera").map(t =>
      `<line x1="${cab.x}" y1="${cab.y}" x2="${t.x}" y2="${t.y}" stroke="#8AA89C" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.7" />`
    ).join("");

    const nodes = territories.map(t => {
      const isUrb = t.zone === "Urbano";
      const isSel = t.id === selectedId;
      const color = isUrb ? "#C26D2E" : "#0F4C3A";
      const r = isUrb ? 13 : 9.5;
      const tip = esc(`<strong>${t.name}</strong><br>${t.zone} · ${t.subdivision}<br><em>Clic para ver variables prioritarias</em>`);
      const labelY = t.y < 140 ? t.y - 17 : t.y + r + 15;
      return `<g class="map-node ${isSel ? "selected" : ""}" data-territory="${t.id}" data-tip="${tip}">
        <circle class="node-pulse" cx="${t.x}" cy="${t.y}" r="${r + 9}" fill="${color}" opacity="${isSel ? 0.22 : 0}" />
        <circle class="node-dot" cx="${t.x}" cy="${t.y}" r="${r}" fill="${color}" stroke="#FFFFFF" stroke-width="2.5" />
        ${isUrb ? `<circle cx="${t.x}" cy="${t.y}" r="4" fill="#FFF" />` : ""}
        <rect x="${t.x - (t.name.length * 3.1 + 6)}" y="${labelY - 10}" width="${t.name.length * 6.2 + 12}" height="15" rx="4" fill="rgba(255,255,255,0.88)" />
        <text x="${t.x}" y="${labelY + 1}" text-anchor="middle" font-size="10.2" font-weight="${isSel || isUrb ? 800 : 600}" fill="#16211D">${esc(isUrb ? "Cabecera (4 comunas)" : t.name)}</text>
      </g>`;
    }).join("");

    return `<svg viewBox="0 0 640 390" width="100%" style="display:block;" role="img" aria-label="Esquema territorial de referencia de Pitalito">
      <defs>
        <pattern id="gridPat" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(15,76,58,0.06)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="640" height="390" rx="8" fill="url(#gridPat)" />
      <!-- Stylized valley polygon representing municipal reference area (NOT cadastral) -->
      <path d="M 95 255 Q 115 110 245 78 Q 415 50 535 120 Q 575 195 495 280 Q 415 355 245 350 Q 115 340 95 255 Z"
        fill="#DCE9E2" fill-opacity="0.72" stroke="#8FB0A2" stroke-width="2" />
      <path d="M 272 215 Q 315 170 362 215 Q 332 260 272 215 Z"
        fill="#F5DEC9" fill-opacity="0.85" stroke="#C26D2E" stroke-width="1.3" stroke-dasharray="3 2" />
      <!-- Compass rose -->
      <g transform="translate(592,42)">
        <circle r="16" fill="rgba(255,255,255,0.8)" stroke="#C6D4CC" />
        <text y="-3" text-anchor="middle" font-size="9" font-weight="800" fill="#0F4C3A">N</text>
        <path d="M0 -13 L-3 -7 L3 -7 Z" fill="#0F4C3A" />
        <text y="11" text-anchor="middle" font-size="8" fill="#687870">S</text>
      </g>
      ${links}
      ${nodes}
      <text x="16" y="376" font-size="10" font-style="italic" fill="#4E6158">Esquema de puntos de referencia para planeación de campo · No es delimitación catastral ni medición de cobertura.</text>
    </svg>`;
  }

  return { donut, groupedBar, horizontalBars, lineTrend, stackedBar100, territoryMap, bindTooltips };
})();
