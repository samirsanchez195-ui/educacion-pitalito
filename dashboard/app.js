/* =====================================================================
   Pitalito Lee y Aprende — Aplicación interactiva (100% Offline)
   ===================================================================== */

(function () {
  const D = window.PITALITO_DATA;
  const C = window.Charts;
  const STORAGE_KEY = "pitalito_lee_aprende_state_v1";

  const NAV_ITEMS = [
    { group: "Presentación y Alcance", id: "resumen", label: "Resumen Ejecutivo", eyebrow: "Observatorio y Consola de Gestión", icon: `<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>` },
    { group: "Presentación y Alcance", id: "territorio", label: "Territorio y Población", eyebrow: "Diagnóstico Contextual · Urbano y Rural", icon: `<path d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>` },
    { group: "Presentación y Alcance", id: "observatorio", label: "Observatorio KPI", eyebrow: "Indicadores, Evaluación y Encuesta Piloto", icon: `<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>`, badge: "10 KPI" },
    { group: "Estrategia e Inversión", id: "intervencion", label: "Plan de Intervención", eyebrow: "7 Líneas Estratégicas y Priorización", icon: `<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>` },
    { group: "Estrategia e Inversión", id: "presupuesto", label: "Presupuesto y Escenarios", eyebrow: "Estimación Financiera COP y Equipo", icon: `<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>` },
    { group: "Implementación", id: "cronograma", label: "Cronograma y Productos", eyebrow: "Ejecución 16 Semanas y Entregables", icon: `<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>` },
    { group: "Implementación", id: "gobernanza", label: "Gobernanza y Contratación", eyebrow: "Marco Normativo y Estudios Previos", icon: `<path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/>` },
    { group: "Implementación", id: "riesgos", label: "Riesgos y Protección", eyebrow: "Matriz Contractual y Ley 1581 de 2012", icon: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
    { group: "Proyección", id: "fase2", label: "Fase 2: Biblioteca Digital", eyebrow: "Alcance Futuro · Fuera del Contrato Inicial", icon: `<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>`, badge: "F2" }
  ];

  const DEFAULT_PRIORITIES = [
    { id: "sim1", name: "Ejemplo: Sede Rural Dispersa (vereda)", zone: "Rural", comprension: 80, bibliografico: 85, tecnologico: 90, territorial: 85, institucional: 50, familiar: 65 },
    { id: "sim2", name: "Ejemplo: Institución Cabecera (comuna)", zone: "Urbano", comprension: 55, bibliografico: 45, tecnologico: 40, territorial: 25, institucional: 75, familiar: 55 },
    { id: "sim3", name: "Ejemplo: Centro Poblado Corregimental", zone: "Rural", comprension: 65, bibliografico: 70, tecnologico: 70, territorial: 65, institucional: 60, familiar: 50 }
  ];

  const DEFAULT_STATE = {
    view: "resumen",
    scenario: "intermedio",
    selectedTerritory: "cabecera",
    dataMode: "official", // "official" | "demo" | "custom"
    obsSubtab: "kpis",
    obsFilters: {
      zona: "todos",
      territorio: "todos",
      sector: "todos",
      edad: "todos",
      grado: "todos",
      acceso: "todos",
      periodo: "M0"
    },
    productStatus: { p1: "pendiente", p2: "pendiente", p3: "pendiente", p4: "pendiente", p5: "pendiente", p6: "pendiente" },
    paymentDone: { 1: false, 2: false, 3: false, 4: false, 5: false },
    protectionChecked: {},
    cdpChecked: {},
    customKPIs: {}, // { [periodo]: { [kpiId]: { urbano: num|null, rural: num|null } } }
    priorityRows: DEFAULT_PRIORITIES,
    surveyAnswers: {},
    riskFilter: "todos"
  };

  function clone(x) {
    return JSON.parse(JSON.stringify(x));
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...clone(DEFAULT_STATE),
        ...parsed,
        obsFilters: { ...DEFAULT_STATE.obsFilters, ...(parsed.obsFilters || {}) },
        productStatus: { ...DEFAULT_STATE.productStatus, ...(parsed.productStatus || {}) },
        paymentDone: { ...DEFAULT_STATE.paymentDone, ...(parsed.paymentDone || {}) },
        protectionChecked: parsed.protectionChecked || {},
        cdpChecked: parsed.cdpChecked || {},
        customKPIs: parsed.customKPIs || {},
        priorityRows: Array.isArray(parsed.priorityRows) && parsed.priorityRows.length ? parsed.priorityRows : clone(DEFAULT_PRIORITIES)
      };
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore storage quota errors */ }
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtCOP(n) {
    return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function openModal(title, htmlContent, onBind) {
    document.getElementById("modalTitle").textContent = title;
    const body = document.getElementById("modalBody");
    body.innerHTML = htmlContent;
    document.getElementById("modalBackdrop").classList.remove("hidden");
    if (onBind) onBind(body);
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
  }

  /* Icons helper */
  const ICON = {
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    warn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`
  };

  /* Exec progress computed from productStatus */
  function getExecutionStats() {
    const weights = { pendiente: 0, en_curso: 0.35, en_revision: 0.75, aprobado: 1 };
    const vals = D.contractProducts.map(p => weights[state.productStatus[p.id] || "pendiente"] || 0);
    const approved = D.contractProducts.filter(p => state.productStatus[p.id] === "aprobado").length;
    const pct = Math.round((vals.reduce((a, b) => a + b, 0) / D.contractProducts.length) * 100);
    const paidSum = D.paymentSchedule.reduce((acc, m) => acc + (state.paymentDone[m.id] ? m.value : 0), 0);
    return { pct, approved, total: D.contractProducts.length, paidSum };
  }

  /* Update sidebar, topbar & demo banner */
  function syncChrome() {
    // Nav
    const groups = [...new Set(NAV_ITEMS.map(i => i.group))];
    document.getElementById("navList").innerHTML = groups.map(g => {
      const items = NAV_ITEMS.filter(i => i.group === g);
      return `<div class="nav-group-label">${esc(g)}</div>` + items.map(it =>
        `<button type="button" class="nav-item ${state.view === it.id ? "active" : ""}" data-nav="${it.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${it.icon}</svg>
          <span>${esc(it.label)}</span>
          ${it.badge ? `<span class="nav-badge">${esc(it.badge)}</span>` : ""}
        </button>`
      ).join("");
    }).join("");

    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-nav");
        saveState();
        closeMobileMenu();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Topbar title
    const cur = NAV_ITEMS.find(i => i.id === state.view) || NAV_ITEMS[0];
    document.getElementById("pageTitle").textContent = cur.label;
    document.getElementById("pageEyebrow").textContent = cur.eyebrow;

    // Scenario buttons
    document.querySelectorAll(".seg-btn[data-scenario]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-scenario") === state.scenario);
    });

    // Sidebar exec progress
    const ex = getExecutionStats();
    document.getElementById("sidebarExecPct").textContent = ex.pct + "%";
    document.getElementById("sidebarExecLabel").textContent = `${ex.approved}/${ex.total} aprobados`;
    document.getElementById("sidebarExecBar").style.width = ex.pct + "%";

    // Demo banner
    document.getElementById("demoBanner").classList.toggle("hidden", state.dataMode !== "demo");
  }

  function closeMobileMenu() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  /* Helper: Priority Score calculation (pág. 26) */
  function calcPriorityScore(row) {
    // Institutional capacity is viability; per p. 26 it shouldn't penalize low-resource schools
    const raw =
      row.comprension * 0.25 +
      row.bibliografico * 0.20 +
      row.tecnologico * 0.20 +
      row.territorial * 0.15 +
      (100 - row.institucional) * 0.10 +
      (100 - row.familiar) * 0.10;
    const score = Math.round(raw * 10) / 10;
    let tier = "Consolidación", badge = "badge-primary";
    if (score >= 65) { tier = "Prioridad inmediata"; badge = "badge-danger"; }
    else if (score >= 45) { tier = "Fortalecimiento"; badge = "badge-amber"; }
    return { score, tier, badge };
  }

  /* =====================================================================
     VIEWS
     ===================================================================== */

  /* 1. RESUMEN EJECUTIVO */
  function renderResumen() {
    const sc = D.scenarios[state.scenario];
    const ex = getExecutionStats();
    const st = D.officialStats;

    return `<div class="view-stack">
      <section class="hero">
        <div>
          <div class="hero-tag">Proyecto Técnico Institucional · ${esc(D.project.dateRef)}</div>
          <h2>Pitalito Lee y Aprende</h2>
          <p>${esc(D.project.generalObjective)}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-accent" data-goto="observatorio">Abrir Observatorio KPI</button>
            <button type="button" class="btn btn-outline" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.3);color:#fff;" data-goto="cronograma">Seguimiento 16 semanas</button>
            <button type="button" class="btn btn-outline" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.3);color:#fff;" data-goto="presupuesto">Comparar escenarios</button>
          </div>
        </div>
        <div class="hero-panel">
          <div class="hero-panel-label">Escenario activo · ${esc(sc.name)} ${sc.recommended ? "★ Recomendado" : ""}</div>
          <div class="hero-panel-value">${fmtCOP(sc.totalCOP)}</div>
          <div class="hero-panel-sub">${esc(sc.sampleNote)} · Estimación de planeación (no cotización)</div>
          <div class="hero-meta-grid">
            <div class="hero-meta-item"><span>Duración referencia</span><strong>${esc(sc.duracion)}</strong></div>
            <div class="hero-meta-item"><span>Cobertura rural</span><strong>${esc(sc.rural)}</strong></div>
            <div class="hero-meta-item"><span>Dashboard municipal</span><strong>${esc(sc.dashboard)}</strong></div>
            <div class="hero-meta-item"><span>Avance ejecución</span><strong>${ex.pct}% (${ex.approved}/6 prod.)</strong></div>
          </div>
        </div>
      </section>

      <div class="grid-5">
        <div class="stat-card">
          <div class="stat-label">IE Oficiales</div>
          <div class="stat-value">${st.ieOficiales}</div>
          <div class="stat-desc"><strong>${st.ieRurales} rurales</strong> y <strong>${st.ieUrbanas} urbanas</strong> en el sector oficial</div>
          <div class="stat-source">● Secretaría de Educación</div>
        </div>
        <div class="stat-card teal">
          <div class="stat-label">Sedes Educativas</div>
          <div class="stat-value">${st.sedesEducativas}</div>
          <div class="stat-desc">Mayor dispersión en los <strong>${st.corregimientos} corregimientos</strong> rurales</div>
          <div class="stat-source">● Plan de Riesgo Escolar 2026–2027</div>
        </div>
        <div class="stat-card indigo">
          <div class="stat-label">Matrícula Oficial</div>
          <div class="stat-value">${st.estudiantesOficiales.toLocaleString("es-CO")}</div>
          <div class="stat-desc">Estudiantes registrados (corte ${esc(st.estudiantesOficialesCorte)})</div>
          <div class="stat-source">● Sector oficial · Privado por consolidar</div>
        </div>
        <div class="stat-card accent">
          <div class="stat-label">Modelos Flexibles</div>
          <div class="stat-value">${st.modelosFlexibles2025.toLocaleString("es-CO")}</div>
          <div class="stat-desc"><strong>${st.modelosFlexiblesPct}%</strong> de la matrícula oficial reportada en 2025</div>
          <div class="stat-source">● Estudio insuficiencia educativa</div>
        </div>
        <div class="stat-card amber">
          <div class="stat-label">Equipos Rurales</div>
          <div class="stat-value">${st.equiposRurales2026.toLocaleString("es-CO")}</div>
          <div class="stat-desc">≈ <strong>1 equipo cada ${String(st.ratioEstudiantesEquipo).replace(".", ",")}</strong> est. rurales (no mide operatividad)</div>
          <div class="stat-source">● Inventario rural 2026</div>
        </div>
      </div>

      <div class="callout warning">
        ${ICON.warn}
        <div>
          <strong>Rigor metodológico del documento:</strong> Esta consola diferencia estrictamente las <strong>cifras oficiales documentadas</strong> de las metas de planeación. Los indicadores de comprensión lectora, hábitos y apropiación TIC <strong>no tienen porcentajes asignados</strong> hasta culminar el trabajo de campo (M0). Además, la <strong>Biblioteca Digital Laboyana</strong> está excluida del contrato inicial (${fmtCOP(sc.totalCOP)}) y se reserva para la Fase 2.
        </div>
      </div>

      <div class="grid-asym">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Comparativo presupuestal por escenario (Millones COP)</div>
              <div class="card-subtitle">Desglose exacto de los 8 rubros de planeación (págs. 34–35)</div>
            </div>
            <span class="badge badge-primary">Activo: ${esc(sc.name)}</span>
          </div>
          ${C.groupedBar(
            ["Equipo prof.", "Campo y logística", "Instrumentos", "Tec. y dashboard", "Estadística y SIG", "Socialización", "Admin. e indirect.", "Contingencia"],
            [
              { name: "Básico ($205M)", values: D.budgetBreakdown.map(b => b.basico), color: "#93B0A5", active: state.scenario === "basico" },
              { name: "Intermedio ★ ($312M)", values: D.budgetBreakdown.map(b => b.intermedio), color: "#0F4C3A", active: state.scenario === "intermedio" },
              { name: "Integral ($425M)", values: D.budgetBreakdown.map(b => b.integral), color: "#C26D2E", active: state.scenario === "integral" }
            ],
            { unit: "M", height: 268 }
          )}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Distribución IE Oficiales y Muestra Planeada</div>
              <div class="card-subtitle">Enfoque territorial diferenciado urbano vs. rural</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-around;flex-wrap:wrap;gap:14px;padding:8px 0;">
            <div style="text-align:center;">
              ${C.donut(
                [
                  { label: "IE Rurales", value: st.ieRurales, color: "#0F4C3A" },
                  { label: "IE Urbanas", value: st.ieUrbanas, color: "#C26D2E" }
                ],
                { size: 158, stroke: 22, centerValue: "16 IE", centerLabel: "Oficiales" }
              )}
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:6px;">
                <span style="color:#0F4C3A;font-weight:700;">● 10 Rurales</span> · <span style="color:#C26D2E;font-weight:700;">● 6 Urbanas</span>
              </div>
            </div>
            <div style="text-align:center;">
              ${C.donut(
                [
                  { label: "Muestra urbana (ref.)", value: sc.id === "intermedio" ? 640 : Math.round(sc.sample / 2), color: "#C26D2E" },
                  { label: "Muestra rural (ref.)", value: sc.id === "intermedio" ? 640 : Math.round(sc.sample / 2), color: "#1D6E7C" }
                ],
                { size: 158, stroke: 22, centerValue: sc.sample.toLocaleString("es-CO"), centerLabel: "Muestra ref." }
              )}
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:6px;">
                Meta preliminar · Confianza 95%
              </div>
            </div>
          </div>
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);font-size:12px;color:var(--text-secondary);">
            <strong>Pregunta central de investigación:</strong> ${esc(D.project.centralQuestion)}
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Estado de los 6 Productos Exigibles</div>
              <div class="card-subtitle">Actualizable en la pestaña Cronograma y Productos</div>
            </div>
            <span class="badge badge-teal">${ex.pct}% ponderado</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${D.contractProducts.map(p => {
              const s = state.productStatus[p.id] || "pendiente";
              const badgeMap = { pendiente: ["badge-neutral", "Pendiente"], en_curso: ["badge-amber", "En curso"], en_revision: ["badge-teal", "En revisión"], aprobado: ["badge-success", "Aprobado"] };
              const [cls, lbl] = badgeMap[s];
              return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;border:1px solid var(--border);border-radius:8px;font-size:12.5px;">
                <div><strong>${esc(p.name)}</strong> · <span style="color:var(--text-secondary);">${esc(p.content)}</span></div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  <span style="font-size:11px;color:var(--text-muted);">${esc(p.week)}</span>
                  <span class="badge ${cls}">${lbl}</span>
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Objetivos Específicos (7)</div>
              <div class="card-subtitle">Articulados al Plan de Desarrollo Municipal 2024–2027</div>
            </div>
          </div>
          <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:7px;font-size:12.6px;color:var(--text-secondary);">
            ${D.project.specificObjectives.map(o => `<li>${esc(o)}</li>`).join("")}
          </ol>
        </div>
      </div>

      <div class="grid-4">
        <button type="button" class="quick-card" data-goto="territorio">
          <strong>Mapa Territorial →</strong>
          <span>Cabecera (4 comunas) y 8 corregimientos rurales + grupos de edad 5–17.</span>
        </button>
        <button type="button" class="quick-card" data-goto="intervencion">
          <strong>Simulador de Priorización →</strong>
          <span>Matriz ponderada 100% para clasificar sedes e intervenciones.</span>
        </button>
        <button type="button" class="quick-card" data-goto="gobernanza">
          <strong>Estudios Previos y Leyes →</strong>
          <span>Concurso de méritos, Decreto 1082, Ley 1581 y checklist CDP.</span>
        </button>
        <button type="button" class="quick-card" data-goto="fase2">
          <strong>Fase 2: Biblioteca Digital →</strong>
          <span>Proyección futura Laboyana (fuera del contrato inicial de $312M).</span>
        </button>
      </div>
    </div>`;
  }

  /* 2. TERRITORIO Y POBLACIÓN */
  function renderTerritorio() {
    const sel = D.territories.find(t => t.id === state.selectedTerritory) || D.territories[0];
    const st = D.officialStats;

    return `<div class="view-stack">
      <div class="grid-asym">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Distribución territorial para el levantamiento de información</div>
              <div class="card-subtitle">Haz clic en la cabecera o en cualquiera de los 8 corregimientos rurales</div>
            </div>
            <div style="display:flex;gap:8px;">
              <span class="badge badge-accent">● Urbano (4 comunas)</span>
              <span class="badge badge-primary">● Rural (8 corregimientos)</span>
            </div>
          </div>
          <div class="map-container">
            ${C.territoryMap(D.territories, state.selectedTerritory)}
          </div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <span class="badge ${sel.zone === "Urbano" ? "badge-accent" : "badge-primary"}">${esc(sel.zone)} · ${esc(sel.subdivision)}</span>
              <h3 class="card-title" style="font-size:18px;margin-top:6px;">${esc(sel.name)}</h3>
            </div>
          </div>
          <p style="font-size:13px;color:var(--text-secondary);">${esc(sel.note)}</p>
          <div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Variables prioritarias en campo</div>
            <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:12.6px;color:var(--text);">
              ${sel.vars.map(v => `<li>${esc(v)}</li>`).join("")}
            </ul>
          </div>
          <div class="callout emerald" style="margin-top:auto;">
            ${ICON.info}
            <div><strong>Criterio fundamental:</strong> La falta de conectividad no puede convertirse en una barrera. Se contemplan bibliotecas itinerantes, contenidos descargables y materiales físicos.</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Segmentación pedagógica de la población (5 a 17 años)</div>
            <div class="card-subtitle">Instrumentos diferenciados por edad, grado y trayectoria educativa (pág. 2)</div>
          </div>
        </div>
        <div class="grid-5">
          ${D.ageSegments.map(seg => `
            <div style="border:1px solid var(--border);border-top:4px solid ${seg.color};border-radius:10px;padding:13px;background:var(--surface-alt);display:flex;flex-direction:column;gap:6px;">
              <strong style="font-size:16px;color:${seg.color};">${esc(seg.range)}</strong>
              <span style="font-size:12px;font-weight:700;color:var(--text);">${esc(seg.stage)}</span>
              <p style="font-size:11.8px;color:var(--text-secondary);line-height:1.45;">${esc(seg.focus)}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="grid-3">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Parámetros muestrales preliminares</div>
              <div class="card-subtitle">Muestreo estratificado y multietápico (págs. 21–22)</div>
            </div>
          </div>
          <ul class="scenario-list">
            <li><span>Confianza estadística</span><strong>${D.sampleParams.confianza}</strong></li>
            <li><span>Margen de error referencia</span><strong>${D.sampleParams.margenError}</strong></li>
            <li><span>Proporción esperada</span><strong>${D.sampleParams.proporcionEsperada}</strong></li>
            <li><span>Efecto de diseño provisional</span><strong>${D.sampleParams.deff}</strong></li>
            <li><span>No respuesta estimada</span><strong>${D.sampleParams.noRespuesta}</strong></li>
            <li><span>Muestra general municipal</span><strong>~${D.sampleParams.muestraGeneral} estudiantes</strong></li>
            <li><span>Muestra comparativa recomendada</span><strong>${D.sampleParams.muestraRecomendada.toLocaleString("es-CO")} (640 U + 640 R)</strong></li>
          </ul>
          <p style="font-size:11.2px;color:var(--text-muted);margin-top:10px;">Nota: Estimación preliminar de planeación. Se ajustará al consolidar el censo real de matrícula oficial, privada y desescolarizada.</p>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Matriz de estratificación (6 variables)</div>
              <div class="card-subtitle">Clasificación objetiva, no subjetiva (pág. 22)</div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Variable</th><th>Clasificación</th></tr></thead>
              <tbody>
                ${D.stratification.map(s => `<tr><td><strong>${esc(s.variable)}</strong></td><td>${esc(s.values)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Referencia de equipos rurales (2026)</div>
              <div class="card-subtitle">Inventario documental — requiere verificación operativa</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;align-items:center;padding-top:4px;">
            <div style="text-align:center;">
              <div style="font-size:38px;font-weight:800;color:var(--primary);line-height:1;">1 : 3,7</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">aprox. <strong>${st.equiposRurales2026.toLocaleString("es-CO")} equipos</strong> para <strong>${st.estudiantesRuralesRef.toLocaleString("es-CO")} estudiantes rurales</strong></div>
            </div>
            <div style="width:100%;">
              ${C.horizontalBars([
                { label: "Estudiantes rurales (ref.)", value: st.estudiantesRuralesRef, color: "#1D6E7C" },
                { label: "Equipos tecnológicos rurales", value: st.equiposRurales2026, color: "#C26D2E" }
              ], { format: v => v.toLocaleString("es-CO") })}
            </div>
            <div class="callout info" style="width:100%;font-size:11.6px;">
              ${ICON.info}
              <div>El inventario no demuestra por sí mismo que los equipos estén operativos, tengan conectividad o se usen pedagógicamente.</div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* 3. OBSERVATORIO KPI */
  function getKPIValue(kpi, periodo) {
    if (state.dataMode === "demo") {
      const pair = kpi.demo[periodo] || { urbano: null, rural: null };
      if (kpi.id === "brecha") {
        return pair.urbano != null && pair.rural != null
          ? { urbano: pair.urbano, rural: pair.rural, main: +(pair.urbano - pair.rural).toFixed(1) }
          : null;
      }
      return pair.urbano != null ? { urbano: pair.urbano, rural: pair.rural } : null;
    }
    if (state.dataMode === "custom") {
      const pData = (state.customKPIs || {})[periodo] || {};
      const rec = kpi.id === "brecha" ? (pData.brecha || pData.comprension) : pData[kpi.id];
      if (!rec || (rec.urbano == null && rec.rural == null)) return null;
      if (kpi.id === "brecha" && rec.urbano != null && rec.rural != null) {
        return { urbano: rec.urbano, rural: rec.rural, main: +(rec.urbano - rec.rural).toFixed(1) };
      }
      return rec;
    }
    return null;
  }

  function renderObservatorio() {
    const f = state.obsFilters;
    const isDemo = state.dataMode === "demo";
    const isCustom = state.dataMode === "custom";
    const periodo = f.periodo;

    const filterBar = `<div class="filter-bar no-print">
      <div class="field"><label>Territorio / Zona</label>
        <select data-obs-filter="zona">
          <option value="todos" ${f.zona === "todos" ? "selected" : ""}>Urbano y Rural</option>
          <option value="urbano" ${f.zona === "urbano" ? "selected" : ""}>Solo Urbano</option>
          <option value="rural" ${f.zona === "rural" ? "selected" : ""}>Solo Rural</option>
        </select>
      </div>
      <div class="field"><label>Comuna / Corregimiento</label>
        <select data-obs-filter="territorio">
          <option value="todos">Todos los puntos</option>
          ${D.territories.map(t => `<option value="${t.id}" ${f.territorio === t.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label>Sector</label>
        <select data-obs-filter="sector">
          <option value="todos" ${f.sector === "todos" ? "selected" : ""}>Oficial y Privado</option>
          <option value="oficial" ${f.sector === "oficial" ? "selected" : ""}>Oficial</option>
          <option value="privado" ${f.sector === "privado" ? "selected" : ""}>Privado</option>
        </select>
      </div>
      <div class="field"><label>Grupo de edad</label>
        <select data-obs-filter="edad">
          <option value="todos">5–17 años (todos)</option>
          ${D.ageSegments.map(s => `<option value="${s.range}" ${f.edad === s.range ? "selected" : ""}>${esc(s.range)}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label>Acceso digital</label>
        <select data-obs-filter="acceso">
          <option value="todos">Todos los niveles</option>
          <option value="alto" ${f.acceso === "alto" ? "selected" : ""}>Alto</option>
          <option value="intermedio" ${f.acceso === "intermedio" ? "selected" : ""}>Intermedio</option>
          <option value="limitado" ${f.acceso === "limitado" ? "selected" : ""}>Limitado</option>
          <option value="sin" ${f.acceso === "sin" ? "selected" : ""}>Sin acceso</option>
        </select>
      </div>
      <div class="field"><label>Periodo de medición</label>
        <select data-obs-filter="periodo">
          ${D.measurementMoments.map(m => `<option value="${m.id}" ${f.periodo === m.id ? "selected" : ""}>${esc(m.label)}</option>`).join("")}
        </select>
      </div>
    </div>`;

    const modeControls = `<div class="card card-compact" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-size:12px;font-weight:700;color:var(--text-secondary);">Modo de datos del Observatorio:</span>
        <div class="subtabs">
          <button type="button" class="subtab-btn ${state.dataMode === "official" ? "active" : ""}" data-datamode="official">Línea base oficial (pendiente)</button>
          <button type="button" class="subtab-btn ${state.dataMode === "custom" ? "active" : ""}" data-datamode="custom">Mis datos de campo</button>
          <button type="button" class="subtab-btn ${state.dataMode === "demo" ? "active" : ""}" data-datamode="demo">Vista previa simulada</button>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button type="button" class="btn btn-primary btn-sm" id="btnEnterFieldData">Registrar / Editar valores (${esc(periodo)})</button>
      </div>
    </div>`;

    const subtabBar = `<div class="subtabs">
      <button type="button" class="subtab-btn ${state.obsSubtab === "kpis" ? "active" : ""}" data-obssub="kpis">10 KPIs Prioritarios</button>
      <button type="button" class="subtab-btn ${state.obsSubtab === "dimensiones" ? "active" : ""}" data-obssub="dimensiones">Matriz Pedagógica y Niveles</button>
      <button type="button" class="subtab-btn ${state.obsSubtab === "tic" ? "active" : ""}" data-obssub="tic">Apropiación TIC (5 Prioridades)</button>
      <button type="button" class="subtab-btn ${state.obsSubtab === "encuesta" ? "active" : ""}" data-obssub="encuesta">Instrumento 1: Encuesta Piloto</button>
    </div>`;

    let inner = "";
    if (state.obsSubtab === "kpis") {
      const kpiCards = D.kpis.map(k => {
        const val = getKPIValue(k, periodo);
        let valueHtml = `<span class="kpi-big pending">Por establecer (${esc(periodo)})</span>`;
        let barHtml = `<div class="progress-track"><div class="progress-fill" style="width:0%"></div></div>`;
        let metaExtra = `<span class="badge badge-neutral">Sin carga de campo</span>`;

        if (val) {
          if (k.id === "brecha") {
            const gap = val.main != null ? val.main : (val.urbano != null && val.rural != null ? +(val.urbano - val.rural).toFixed(1) : null);
            valueHtml = gap != null
              ? `<span class="kpi-big" style="color:${gap > 12 ? "var(--danger)" : "var(--accent)"};">${gap} pp</span>`
              : `<span class="kpi-big pending">Falta zona</span>`;
            barHtml = `<div class="progress-track"><div class="progress-fill ${gap > 12 ? "danger" : "accent"}" style="width:${Math.min((gap || 0) * 2.5, 100)}%"></div></div>`;
            metaExtra = `<span class="badge ${isDemo ? "badge-danger" : "badge-success"}">${isDemo ? "Simulado" : "Campo"} · U−R</span>`;
          } else {
            const max = k.max || 100;
            const showU = f.zona === "todos" || f.zona === "urbano";
            const showR = f.zona === "todos" || f.zona === "rural";
            const uTxt = val.urbano != null ? `${val.urbano}${k.unit === "%" ? "%" : " " + k.unit}` : "—";
            const rTxt = val.rural != null ? `${val.rural}${k.unit === "%" ? "%" : " " + k.unit}` : "—";
            valueHtml = `<div style="display:flex;gap:14px;align-items:baseline;flex-wrap:wrap;">
              ${showU ? `<div><span style="font-size:10.5px;font-weight:700;color:var(--accent);display:block;">URBANO</span><span class="kpi-big" style="color:var(--accent);font-size:20px;">${uTxt}</span></div>` : ""}
              ${showR ? `<div><span style="font-size:10.5px;font-weight:700;color:var(--primary);display:block;">RURAL</span><span class="kpi-big" style="font-size:20px;">${rTxt}</span></div>` : ""}
            </div>`;
            const pctFill = showR && val.rural != null ? (val.rural / max) * 100 : ((val.urbano || 0) / max) * 100;
            barHtml = `<div class="progress-track"><div class="progress-fill ${f.zona === "urbano" ? "accent" : ""}" style="width:${Math.min(pctFill, 100)}%"></div></div>`;
            metaExtra = `<span class="badge ${isDemo ? "badge-danger" : "badge-success"}">${isDemo ? "Simulado" : "Dato registrado"}</span>`;
          }
        }

        return `<article class="kpi-item">
          <div class="kpi-item-top">
            <div>
              <div class="kpi-name">${esc(k.name)}</div>
              <div class="kpi-formula">${esc(k.formula)}</div>
            </div>
            ${metaExtra}
          </div>
          <div class="kpi-value-row">${valueHtml}</div>
          ${barHtml}
          <div class="kpi-meta">
            <span><strong>Meta propuesta:</strong> ${esc(k.target)}</span>
            <span><strong>Corte:</strong> ${esc(periodo)}</span>
          </div>
        </article>`;
      }).join("");

      const chartsBlock = (isDemo || isCustom) ? `
        <div class="grid-2">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Evolución de comprensión lectora (M0 → M3)</div>
                <div class="card-subtitle">${isDemo ? "Curva ILUSTRATIVA — No son resultados reales" : "Evolución según datos registrados"}</div>
              </div>
              ${isDemo ? `<span class="badge badge-danger">SIMULADO</span>` : `<span class="badge badge-success">CAMPO</span>`}
            </div>
            ${C.lineTrend(
              ["M0 (Base)", "M1 (6m)", "M2 (1a)", "M3 (2a)"],
              [
                { name: "Urbano", color: "#C26D2E", values: D.measurementMoments.map(m => (getKPIValue(D.kpis[0], m.id) || {}).urbano ?? null) },
                { name: "Rural", color: "#0F4C3A", values: D.measurementMoments.map(m => (getKPIValue(D.kpis[0], m.id) || {}).rural ?? null) }
              ],
              { unit: "%", maxVal: 100, minVal: 0 }
            )}
          </div>
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Comparativo Urbano vs. Rural (${esc(periodo)})</div>
                <div class="card-subtitle">Indicadores porcentuales clave</div>
              </div>
            </div>
            ${C.groupedBar(
              ["Comprensión", "Hábito", "Bibliotecas", "Acceso dig.", "TIC", "Familias"],
              [
                { name: "Urbano", color: "#C26D2E", values: ["comprension", "habito", "uso_bib", "acceso_dig", "aprop_tic", "part_fam"].map(id => (getKPIValue(D.kpis.find(k => k.id === id), periodo) || {}).urbano || 0) },
                { name: "Rural", color: "#0F4C3A", values: ["comprension", "habito", "uso_bib", "acceso_dig", "aprop_tic", "part_fam"].map(id => (getKPIValue(D.kpis.find(k => k.id === id), periodo) || {}).rural || 0) }
              ],
              { unit: "%", maxVal: 100, height: 215 }
            )}
          </div>
        </div>` : `<div class="callout info">
          ${ICON.info}
          <div>
            <strong>Observatorio en estado oficial (sin resultados fabricados):</strong> Según las págs. 11–12 y 27 del documento, <em>"los valores se alimentarán después del trabajo de campo; no se deben asignar porcentajes de cumplimiento antes de obtener los resultados reales."</em> Para previsualizar gráficos en una presentación ante la Alcaldía, usa el botón <strong>"Vista previa simulada"</strong> o carga tus propios datos con <strong>"Registrar / Editar valores"</strong>.
          </div>
        </div>`;

      inner = `${chartsBlock}<div class="kpi-grid">${kpiCards}</div>`;
    } else if (state.obsSubtab === "dimensiones") {
      inner = `<div class="grid-asym">
        <div class="card">
          <div class="card-header"><div><div class="card-title">Matriz de evaluación pedagógica (6 dimensiones)</div><div class="card-subtitle">Centro técnico del estudio (pág. 5)</div></div></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Dimensión</th><th>Qué se debe medir</th><th>Instrumento</th></tr></thead>
            <tbody>${D.evalDimensions.map(e => `<tr><td><strong>${esc(e.dim)}</strong></td><td>${esc(e.measure)}</td><td><span class="badge badge-primary">${esc(e.instrument)}</span></td></tr>`).join("")}</tbody>
          </table></div>
          <div style="margin-top:14px;">
            <div style="font-size:12px;font-weight:700;margin-bottom:6px;">4 capacidades de la competencia lectora (referente ICFES Saber 3.°, 5.°, 7.° y 9.°):</div>
            <div class="chip-list">
              <span class="chip">1. Comprensión literal</span>
              <span class="chip">2. Comprensión inferencial</span>
              <span class="chip">3. Comprensión crítica</span>
              <span class="chip">4. Producción textual</span>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div><div class="card-title">Niveles de desarrollo lector (4 niveles)</div><div class="card-subtitle">Rúbricas ajustadas por edad y grado (pág. 23)</div></div></div>
          ${D.readingLevels.map(l => `<div style="border-left:4px solid ${l.color};padding:8px 12px;margin-bottom:9px;background:var(--surface-alt);border-radius:0 8px 8px 0;">
            <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="color:${l.color};">${esc(l.level)}</strong><span class="badge badge-neutral">${esc(l.need)}</span></div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">${esc(l.desc)}</div>
          </div>`).join("")}
          ${isDemo ? `<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);">
            ${C.stackedBar100("Zona Urbana (Simulado)", D.readingLevels.map(l => ({ label: l.level, value: l.demoUrb, color: l.color })))}
            ${C.stackedBar100("Zona Rural (Simulado)", D.readingLevels.map(l => ({ label: l.level, value: l.demoRur, color: l.color })))}
          </div>` : `<div style="font-size:11.5px;color:var(--text-muted);margin-top:8px;">Los porcentajes por nivel se calcularán tras el pilotaje y aplicación de pruebas reales.</div>`}
        </div>
      </div>`;
    } else if (state.obsSubtab === "tic") {
      inner = `<div class="grid-3">
        ${D.ticPriorities.map(p => `<div class="card">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
            <span class="badge badge-indigo">Prioridad ${p.id}</span>
            <strong style="font-size:14px;">${esc(p.title)}</strong>
          </div>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px;font-size:12.4px;color:var(--text-secondary);">
            ${p.items.map(it => `<li>${esc(it)}</li>`).join("")}
          </ul>
        </div>`).join("")}
        <div class="card card-tint">
          <strong style="font-size:14px;color:var(--primary);">5 Componentes de diagnóstico TIC</strong>
          <p style="font-size:12px;color:var(--text-muted);margin:4px 0 10px;">No se trata de entregar dispositivos sin estrategia educativa (pág. 6).</p>
          <div class="chip-list">
            <span class="chip">Conectividad</span>
            <span class="chip">Dispositivos</span>
            <span class="chip">Alfabetización digital</span>
            <span class="chip">Lectura digital</span>
            <span class="chip">Seguridad digital</span>
          </div>
        </div>
      </div>`;
    } else if (state.obsSubtab === "encuesta") {
      const answeredCount = Object.keys(state.surveyAnswers).length;
      inner = `<div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Encuesta piloto de hábitos lectores y TIC (Instrumento 1)</div>
            <div class="card-subtitle">Ejemplo de instrumento del documento (págs. 8–9) — NO constituye aún una muestra municipal</div>
          </div>
          <span class="badge badge-amber">${answeredCount} de 6 respondidas (vista de prueba)</span>
        </div>
        <div class="grid-2">
          ${D.pilotSurvey.map((item, idx) => `<div class="survey-q">
            <h4>${esc(item.q)}</h4>
            <div class="survey-opts">
              ${item.options.map(opt => `<button type="button" class="survey-opt ${state.surveyAnswers[idx] === opt ? "selected" : ""}" data-survey-q="${idx}" data-survey-opt="${esc(opt)}">${esc(opt)}</button>`).join("")}
            </div>
          </div>`).join("")}
        </div>
        <div class="callout info" style="margin-top:14px;">
          ${ICON.info}
          <div>Se complementa con: <strong>Instrumento 2</strong> (Prueba de comprensión lectora por edad), <strong>Instrumento 3</strong> (Encuesta a docentes) e <strong>Instrumento 4</strong> (Encuesta a padres de familia).</div>
        </div>
      </div>`;
    }

    return `<div class="view-stack">${filterBar}${modeControls}${subtabBar}${inner}</div>`;
  }

  /* 4. PLAN DE INTERVENCIÓN + SIMULADOR DE PRIORIZACIÓN */
  function renderIntervencion() {
    const scored = state.priorityRows.map(r => ({ ...r, ...calcPriorityScore(r) })).sort((a, b) => b.score - a.score);

    return `<div class="view-stack">
      <div class="grid-asym">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Simulador de matriz de priorización de necesidades (100%)</div>
              <div class="card-subtitle">Evalúa instituciones o veredas con los pesos exactos de la pág. 26 para decidir inversión</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btnAddPriority">+ Agregar sede / IE</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Institución / Sede (ejemplos editables)</th>
                  <th>Zona</th>
                  <th class="num">Puntaje</th>
                  <th>Clasificación</th>
                  <th class="no-print">Acción</th>
                </tr>
              </thead>
              <tbody>
                ${scored.map(r => `<tr>
                  <td><strong>${esc(r.name)}</strong><div style="font-size:10.5px;color:var(--text-muted);">Comp:${r.comprension} · Bib:${r.bibliografico} · TIC:${r.tecnologico} · Terr:${r.territorial} · Cap:${r.institucional} · Fam:${r.familiar}</div></td>
                  <td><span class="badge ${r.zone === "Rural" ? "badge-primary" : "badge-accent"}">${esc(r.zone)}</span></td>
                  <td class="num"><strong style="font-size:14.5px;">${r.score}</strong>/100</td>
                  <td><span class="badge ${r.badge}">${esc(r.tier)}</span></td>
                  <td class="no-print" style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-xs" data-edit-prio="${r.id}">Editar</button>
                    <button type="button" class="btn btn-ghost btn-xs" data-del-prio="${r.id}" title="Eliminar">✕</button>
                  </td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="callout warning" style="margin-top:12px;font-size:11.8px;">
            ${ICON.warn}
            <div>Los registros iniciales son <strong>ejemplos demostrativos</strong> del simulador. La puntuación oficial se asignará únicamente tras recoger los datos de campo. Mayor necesidad = mayor prioridad; la capacidad institucional evalúa viabilidad sin penalizar sedes con menos recursos.</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div><div class="card-title">Criterios y pesos propuestos</div><div class="card-subtitle">Suma exacta = 100 % (pág. 26)</div></div></div>
          <div class="weight-list">
            ${D.prioritizationWeights.map((w, i) => `
              <div class="weight-item">
                <span><strong>${esc(w.label)}</strong></span>
                <strong style="color:var(--primary);">${w.weight}%</strong>
                <div class="progress-track weight-bar"><div class="progress-fill ${i === 1 || i === 2 ? "teal" : (i === 3 ? "accent" : "")}" style="width:${w.weight * 3.5}%"></div></div>
              </div>
            `).join("")}
          </div>
          <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);font-size:11.8px;color:var(--text-secondary);display:flex;flex-direction:column;gap:5px;">
            <div><span class="badge badge-danger">≥ 65 pts</span> <strong>Prioridad inmediata</strong> — Primera atención</div>
            <div><span class="badge badge-amber">45–64 pts</span> <strong>Fortalecimiento</strong> — Segunda etapa</div>
            <div><span class="badge badge-primary">&lt; 45 pts</span> <strong>Consolidación</strong> — Desarrollo continuo</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div><div class="card-title">7 Líneas estratégicas de intervención (págs. 23–25)</div><div class="card-subtitle">Hoja de ruta para pasar del diagnóstico a la inversión pública municipal</div></div></div>
        <div class="grid-3">
          ${D.interventionLines.map(l => `<div style="border:1px solid var(--border);border-radius:11px;padding:15px;background:${l.id === 3 ? "var(--accent-soft)" : "var(--surface-alt)"};display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="badge ${l.id === 3 ? "badge-accent" : "badge-primary"}">Línea ${l.id}</span>
              ${l.badge ? `<span class="badge badge-amber">${esc(l.badge)}</span>` : ""}
            </div>
            <strong style="font-size:14px;line-height:1.3;">${esc(l.title)}</strong>
            <p style="font-size:12px;color:var(--text-secondary);">${esc(l.goal)}</p>
            <ul style="margin:0;padding-left:16px;font-size:11.6px;color:var(--text-secondary);display:flex;flex-direction:column;gap:3px;">
              ${l.actions.map(a => `<li>${esc(a)}</li>`).join("")}
            </ul>
          </div>`).join("")}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><div><div class="card-title">4 Proyectos específicos sugeridos</div><div class="card-subtitle">Págs. 12–13</div></div></div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${D.suggestedProjects.map(p => `<div style="padding:10px 12px;border:1px solid var(--border);border-radius:9px;background:var(--surface-alt);">
              <strong style="font-size:13px;color:var(--primary);">${esc(p.name)}</strong>
              <p style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${esc(p.desc)}</p>
            </div>`).join("")}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div><div class="card-title">3 Modalidades de biblioteca y plataformas</div><div class="card-subtitle">Pág. 8 · Priorizar acceso offline en el sector rural</div></div></div>
          <div class="chip-list" style="margin-bottom:12px;">
            <span class="badge badge-primary">A. Biblioteca física</span>
            <span class="badge badge-teal">B. Biblioteca digital</span>
            <span class="badge badge-accent">C. Biblioteca itinerante (maletas viajeras)</span>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>Plataforma recomendada</th><th>Aplicación pedagógica</th></tr></thead>
            <tbody>${D.recommendedPlatforms.map(pl => `<tr><td><strong>${esc(pl.name)}</strong></td><td>${esc(pl.use)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
      </div>
    </div>`;
  }

  /* 5. PRESUPUESTO Y ESCENARIOS */
  function renderPresupuesto() {
    const activeSc = D.scenarios[state.scenario];
    const ex = getExecutionStats();

    return `<div class="view-stack">
      <div class="callout warning">
        ${ICON.warn}
        <div>
          <strong>Estimaciones de planeación, NO cotizaciones oficiales:</strong> Los valores en pesos colombianos (COP) corresponden a estructuración presupuestal preliminar (Dic. 2026). El valor definitivo depende del estudio de mercado, al menos 3 cotizaciones comparables, impuestos y disponibilidad presupuestal (CDP). <strong>No incluye compra de equipos, libros, conectividad ni desarrollo de la Biblioteca Digital Laboyana.</strong>
        </div>
      </div>

      <div class="grid-3">
        ${Object.values(D.scenarios).map(s => `
          <div class="scenario-card ${state.scenario === s.id ? "active" : ""}" data-pick-scenario="${s.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:16px;">Escenario ${esc(s.name)}</strong>
              ${s.recommended ? `<span class="badge badge-accent">★ Recomendado</span>` : `<span class="badge badge-neutral">${esc(s.duracion)}</span>`}
            </div>
            <div class="scenario-price">${fmtCOP(s.totalCOP)}</div>
            <div style="font-size:12px;color:var(--text-secondary);">${esc(s.utilidad)}</div>
            <ul class="scenario-list">
              <li><span>Muestra de referencia</span><strong>${s.sample.toLocaleString("es-CO")} est.</strong></li>
              <li><span>Trabajo rural</span><strong>${esc(s.rural)}</strong></li>
              <li><span>Dashboard</span><strong>${esc(s.dashboard)}</strong></li>
              <li><span>Cartografía</span><strong>${esc(s.cartografia)}</strong></li>
              <li><span>Duración estimada</span><strong>${esc(s.duracion)}</strong></li>
            </ul>
            <button type="button" class="btn ${state.scenario === s.id ? "btn-primary" : "btn-outline"} btn-sm" style="margin-top:auto;">
              ${state.scenario === s.id ? "Escenario seleccionado" : "Seleccionar escenario"}
            </button>
          </div>
        `).join("")}
      </div>

      <div class="grid-asym">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Desglose económico comparativo (Millones COP)</div>
              <div class="card-subtitle">Suma verificada: Básico $205M · Intermedio $312M · Integral $425M</div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Componente</th><th class="num">Básico</th><th class="num">Intermedio ★</th><th class="num">Integral</th></tr></thead>
              <tbody>
                ${D.budgetBreakdown.map(b => `<tr>
                  <td>${esc(b.component)}</td>
                  <td class="num ${state.scenario === "basico" ? "tr-highlight" : ""}">$${b.basico} M</td>
                  <td class="num ${state.scenario === "intermedio" ? "tr-highlight" : ""}">$${b.intermedio} M</td>
                  <td class="num ${state.scenario === "integral" ? "tr-highlight" : ""}">$${b.integral} M</td>
                </tr>`).join("")}
                <tr class="tr-highlight">
                  <td>TOTAL ESTIMADO</td>
                  <td class="num">$205 M</td>
                  <td class="num">$312 M</td>
                  <td class="num">$425 M</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Equipo interdisciplinario (Intermedio = $158M)</div>
              <div class="card-subtitle">Bolsas presupuestales referenciales de honorarios (pág. 35)</div>
            </div>
          </div>
          ${C.horizontalBars(
            D.teamCosts.map(t => ({
              label: t.role,
              tag: t.dedication,
              value: t.amount,
              sub: t.resp,
              color: "#0F4C3A"
            })),
            { format: v => fmtCOP(v) }
          )}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Esquema de pagos propuesto (Escenario Intermedio = $312.000.000 COP)</div>
            <div class="card-subtitle">Pagos sujetos a resultados verificables, no únicamente tiempo transcurrido (pág. 41)</div>
          </div>
          <span class="badge badge-primary">Desembolsado (control): ${fmtCOP(ex.paidSum)}</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th class="no-print">Pagado</th><th>Hito</th><th>Condición de pago</th><th>Producto vinculado</th><th class="num">%</th><th class="num">Valor COP</th></tr></thead>
            <tbody>
              ${D.paymentSchedule.map(m => `<tr class="${state.paymentDone[m.id] ? "tr-highlight" : ""}">
                <td class="no-print" style="text-align:center;"><input type="checkbox" data-pay-check="${m.id}" ${state.paymentDone[m.id] ? "checked" : ""} style="accent-color:var(--primary);width:16px;height:16px;cursor:pointer;" /></td>
                <td><strong>Pago ${m.id}</strong></td>
                <td>${esc(m.condition)}</td>
                <td><span class="badge badge-neutral">${esc(m.linkedProduct)}</span></td>
                <td class="num">${m.pct}%</td>
                <td class="num"><strong>${fmtCOP(m.value)}</strong></td>
              </tr>`).join("")}
              <tr class="tr-highlight">
                <td class="no-print"></td><td colspan="3">TOTAL ESQUEMA INTERMEDIO</td><td class="num">100%</td><td class="num">$312.000.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  }

  /* 6. CRONOGRAMA Y PRODUCTOS */
  function renderCronograma() {
    const ex = getExecutionStats();
    const phases = [
      { id: 1, name: "Planeación y caracterización", color: "#0F4C3A" },
      { id: 2, name: "Trabajo de campo y piloto", color: "#1D6E7C" },
      { id: 3, name: "Procesamiento y diagnóstico", color: "#3B4F8A" },
      { id: 4, name: "Intervención y dashboard", color: "#C26D2E" },
      { id: 5, name: "Socialización y entrega", color: "#1E6B47" }
    ];

    return `<div class="view-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Cronograma institucional de ejecución (16 semanas)</div>
            <div class="card-subtitle">12 actividades clave · Escenario de referencia (pág. 29)</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${phases.map(ph => `<span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:var(--text-secondary);">
              <span style="width:10px;height:10px;border-radius:3px;background:${ph.color};display:inline-block;"></span>${esc(ph.name)}
            </span>`).join("")}
          </div>
        </div>
        <div class="gantt-wrap">
          <div class="gantt-grid">
            <div class="gantt-row header">
              <div class="gantt-cell">Actividad</div>
              <div class="gantt-cell">Responsable</div>
              ${Array.from({ length: 16 }, (_, i) => `<div class="gantt-wk">S${i + 1}</div>`).join("")}
            </div>
            ${D.schedule.map(s => {
              const leftPct = ((s.start - 1) / 16) * 100;
              const widthPct = ((s.end - s.start + 1) / 16) * 100;
              const phCls = s.phase === 1 ? "" : "phase-" + s.phase;
              return `<div class="gantt-row">
                <div class="gantt-cell"><strong>${esc(s.activity)}</strong></div>
                <div class="gantt-cell" style="font-size:11px;color:var(--text-muted);">${esc(s.owner)}</div>
                <div class="gantt-bar-span">
                  ${Array.from({ length: 16 }, () => `<div class="gantt-bg-cell"></div>`).join("")}
                  <div class="gantt-bar ${phCls}" style="left:${leftPct}%;width:calc(${widthPct}% - 4px);margin-left:2px;" data-tip="<strong>${esc(s.activity)}</strong><br>${esc(s.label)} · ${esc(s.owner)}">${esc(s.label)}</div>
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Control de los 6 productos exigibles del contrato</div>
            <div class="card-subtitle">Cambia el estado de cada entregable; se guarda automáticamente en este navegador</div>
          </div>
          <div style="min-width:190px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px;"><span>Avance global</span><span>${ex.pct}%</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${ex.pct}%"></div></div>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Producto</th><th>Contenido exigible</th><th>Fecha estimada</th><th>Formato</th><th>Estado</th></tr></thead>
            <tbody>
              ${D.contractProducts.map(p => {
                const st = state.productStatus[p.id] || "pendiente";
                return `<tr>
                  <td><strong>${esc(p.name)}</strong></td>
                  <td>${esc(p.content)}</td>
                  <td><span class="badge badge-neutral">${esc(p.week)}</span></td>
                  <td style="font-size:12px;color:var(--text-muted);">${esc(p.format)}</td>
                  <td>
                    <select class="status-select ${st}" data-prod-status="${p.id}">
                      <option value="pendiente" ${st === "pendiente" ? "selected" : ""}>Pendiente</option>
                      <option value="en_curso" ${st === "en_curso" ? "selected" : ""}>En curso</option>
                      <option value="en_revision" ${st === "en_revision" ? "selected" : ""}>En revisión</option>
                      <option value="aprobado" ${st === "aprobado" ? "selected" : ""}>Aprobado</option>
                    </select>
                  </td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><div><div class="card-title">Paquete de entregables institucionales (7)</div><div class="card-subtitle">Págs. 31–32</div></div></div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${D.institutionalDeliverables.map(it => `<div style="display:flex;gap:10px;padding:9px 11px;border:1px solid var(--border);border-radius:9px;">
              <strong style="color:var(--primary);font-size:15px;font-variant-numeric:tabular-nums;">${it.num}</strong>
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;gap:8px;"><strong>${esc(it.title)}</strong><span class="badge badge-neutral">${esc(it.format)}</span></div>
                <div style="font-size:12px;color:var(--text-secondary);">${esc(it.desc)}</div>
              </div>
            </div>`).join("")}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div><div class="card-title">Checklist de entregables del estudio (12)</div><div class="card-subtitle">Pág. 14</div></div></div>
          <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:7px;font-size:12.6px;color:var(--text-secondary);">
            ${D.studyDeliverables.map(d => `<li>${esc(d)}</li>`).join("")}
          </ol>
        </div>
      </div>
    </div>`;
  }

  /* 7. GOBERNANZA Y CONTRATACIÓN */
  function renderGobernanza() {
    const cdpDone = D.cdpSteps.filter((_, i) => state.cdpChecked[i]).length;

    return `<div class="view-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Modelo de gobernanza y articulación institucional</div>
            <div class="card-subtitle">Estructura de dirección participativa y transparente (págs. 29–30)</div>
          </div>
        </div>
        <div class="gov-level">
          <div class="gov-box top">
            <h4>ALCALDÍA MUNICIPAL DE PITALITO</h4>
            <p style="font-size:12px;opacity:0.9;">Orientación institucional y articulación presupuestal</p>
          </div>
          <div class="gov-arrow">▼</div>
          <div class="gov-box mid">
            <h4>SECRETARÍA DE EDUCACIÓN MUNICIPAL</h4>
            <p style="font-size:12px;color:var(--text-secondary);">Entidad articuladora, supervisión técnica y verificación de productos</p>
          </div>
          <div class="gov-arrow">▼</div>
          <div class="gov-box">
            <h4>COMITÉ TÉCNICO MUNICIPAL</h4>
            <p style="font-size:12px;color:var(--text-muted);">Educación · Cultura · TIC · Bibliotecas · Planeación</p>
          </div>
          <div class="gov-arrow">▼</div>
          <div class="gov-teams">
            <div class="gov-team"><strong>Equipo Pedagógico</strong><span>Lectura y evaluación</span></div>
            <div class="gov-team" style="border-top-color:var(--accent);"><strong>Equipo Tecnológico</strong><span>Datos y bibliotecas digitales</span></div>
            <div class="gov-team" style="border-top-color:var(--indigo);"><strong>Equipo Territorial</strong><span>Instituciones y familias</span></div>
            <div class="gov-team" style="border-top-color:var(--primary);"><strong>Equipo de Evaluación</strong><span>Indicadores y resultados</span></div>
          </div>
        </div>
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
          <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:8px;">12 Actores convocados</div>
          <div class="chip-list">${D.governanceActors.map(a => `<span class="chip">${esc(a)}</span>`).join("")}</div>
        </div>
      </div>

      <div class="grid-asym">
        <div class="card">
          <div class="card-header"><div><div class="card-title">Marco normativo y contratación pública</div><div class="card-subtitle">Alineación jurídica obligatoria antes de abrir el proceso (págs. 18, 39)</div></div></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Referente</th><th>Ámbito</th><th>Aplicación al proyecto</th></tr></thead>
              <tbody>
                ${D.normativeFramework.map(n => `<tr>
                  <td><strong>${esc(n.ref)}</strong></td>
                  <td><span class="badge badge-primary">${esc(n.scope)}</span></td>
                  <td>${esc(n.application)}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="callout info" style="margin-top:12px;font-size:12px;">
            ${ICON.info}
            <div><strong>Modalidad de selección:</strong> Si jurídicamente se clasifica como consultoría (art. 32, Ley 80 de 1993), debe estudiarse el <strong>concurso de méritos</strong>. La Oficina Jurídica debe validar la clasificación definitiva antes de publicar el proceso.</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div><div class="card-title">Checklist previo al inicio contractual</div><div class="card-subtitle">Certificación y disponibilidad presupuestal — pág. 43</div></div>
            <span class="badge badge-primary">${cdpDone}/7 verificados</span>
          </div>
          <div class="checklist">
            ${D.cdpSteps.map((st, idx) => `<label class="check-row ${state.cdpChecked[idx] ? "done" : ""}">
              <input type="checkbox" data-cdp-check="${idx}" ${state.cdpChecked[idx] ? "checked" : ""} />
              <span class="check-text" style="font-size:12.4px;"><strong>${idx + 1}.</strong> ${esc(st)}</span>
            </label>`).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div><div class="card-title">Tipos de oferentes potenciales y fuentes del estudio de mercado</div><div class="card-subtitle">Págs. 40–41</div></div></div>
        <div class="grid-2">
          <div class="table-wrap"><table>
            <thead><tr><th>Tipo de oferente</th><th>Experiencia requerida</th></tr></thead>
            <tbody>${D.bidderTypes.map(b => `<tr><td><strong>${esc(b.type)}</strong></td><td>${esc(b.exp)}</td></tr>`).join("")}</tbody>
          </table></div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:12.6px;color:var(--text-secondary);">
            <strong style="color:var(--text);">6 Fuentes recomendadas para el estudio de mercado:</strong>
            <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px;">
              <li>Procesos comparables publicados en Colombia Compra Eficiente.</li>
              <li>Contratos de consultoría educativa registrados en SECOP.</li>
              <li>Cotizaciones de universidades y firmas especializadas (mín. 3 comparables).</li>
              <li>Antecedentes contractuales del municipio.</li>
              <li>Referencias de costos de equipos profesionales.</li>
              <li>Costos de transporte y logística para las zonas rurales de Pitalito.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* 8. RIESGOS Y PROTECCIÓN DE MENORES */
  function renderRiesgos() {
    const protDone = D.dataProtectionChecks.filter((_, i) => state.protectionChecked[i]).length;

    const cells = [
      { impact: "Muy alto", probs: ["Baja", "Media", "Alta"], cls: ["hm-high", "hm-crit", "hm-crit"] },
      { impact: "Alto", probs: ["Baja", "Media", "Alta"], cls: ["hm-med", "hm-high", "hm-crit"] },
      { impact: "Medio", probs: ["Baja", "Media", "Alta"], cls: ["hm-low", "hm-med", "hm-high"] }
    ];

    const filteredRisks = D.contractualRisks.filter(r => {
      if (state.riskFilter === "todos") return true;
      return r.prob === state.riskFilter || r.impact === state.riskFilter;
    });

    return `<div class="view-stack">
      <div class="grid-asym">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Mapa de calor: riesgos contractuales (Probabilidad × Impacto)</div>
              <div class="card-subtitle">9 riesgos clave identificados en los estudios previos (págs. 41–42)</div>
            </div>
          </div>
          <div class="heat-matrix">
            <div></div>
            <div class="hm-head">Prob. Baja</div>
            <div class="hm-head">Prob. Media</div>
            <div class="hm-head">Prob. Alta</div>
            ${cells.map(row => `
              <div class="hm-ylabel">Imp. ${row.impact}</div>
              ${row.probs.map((p, pi) => {
                const items = D.contractualRisks.filter(r => r.impact === row.impact && r.prob === p);
                return `<div class="hm-cell ${row.cls[pi]}">
                  ${items.map(it => `<span class="hm-chip" data-tip="<strong>${esc(it.risk)}</strong><br>Prob: ${it.prob} · Impacto: ${it.impact}<br>Mitigación: ${esc(it.mitigation)}">${esc(it.risk)}</span>`).join("")}
                </div>`;
              }).join("")}
            `).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Protección de datos de menores</div>
              <div class="card-subtitle">Obligatorio · Ley 1581 de 2012 (pág. 31)</div>
            </div>
            <span class="badge badge-primary">${protDone}/8 controles</span>
          </div>
          <div class="checklist">
            ${D.dataProtectionChecks.map((item, idx) => `<label class="check-row ${state.protectionChecked[idx] ? "done" : ""}">
              <input type="checkbox" data-prot-check="${idx}" ${state.protectionChecked[idx] ? "checked" : ""} />
              <span class="check-text" style="font-size:12.2px;">${esc(item)}</span>
            </label>`).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Registro detallado de riesgos y mitigación</div>
            <div class="card-subtitle">Las garantías exigibles deben ajustarse a la matriz, modalidad y valor contractual</div>
          </div>
          <div class="subtabs">
            ${["todos", "Alta", "Media", "Muy alto"].map(flt => `<button type="button" class="subtab-btn ${state.riskFilter === flt ? "active" : ""}" data-risk-flt="${flt}">${flt === "todos" ? "Todos (9)" : flt}</button>`).join("")}
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Riesgo contractual</th><th>Probabilidad</th><th>Impacto</th><th>Medida de mitigación</th></tr></thead>
            <tbody>
              ${filteredRisks.map(r => `<tr>
                <td><strong>${esc(r.risk)}</strong></td>
                <td><span class="badge ${r.prob === "Alta" ? "badge-danger" : (r.prob === "Media" ? "badge-amber" : "badge-success")}">${r.prob}</span></td>
                <td><span class="badge ${r.impact === "Muy alto" ? "badge-danger" : (r.impact === "Alto" ? "badge-accent" : "badge-neutral")}">${r.impact}</span></td>
                <td>${esc(r.mitigation)}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  }

  /* 9. FASE 2: BIBLIOTECA DIGITAL LABOYANA */
  function renderFase2() {
    return `<div class="view-stack">
      <div class="callout accent">
        ${ICON.warn}
        <div>
          <strong>Exclusión expresa del contrato inicial:</strong> La <strong>Biblioteca Digital Laboyana</strong> <u>NO forma parte</u> del presupuesto de los $312.000.000 COP (ni de los escenarios Básico o Integral). Se formulará en una <strong>segunda etapa</strong> con su propio diagnóstico técnico, licenciamiento de derechos de autor, presupuesto y proceso contractual (págs. 24, 38 y 44).
        </div>
      </div>

      <div class="hero" style="background:linear-gradient(135deg,#1D6E7C 0%,#0F4C3A 100%);">
        <div>
          <div class="hero-tag">Proyección Segunda Fase · Post-diagnóstico</div>
          <h2>Biblioteca Digital Laboyana</h2>
          <p>Entorno digital municipal de acceso a contenidos educativos y bibliográficos clasificados por edad, grado y competencia, diseñado para funcionar también con bajo consumo de datos y contenidos descargables autorizados sin conexión para las zonas rurales de Pitalito.</p>
        </div>
        <div class="hero-panel">
          <div class="hero-panel-label">Prerrequisitos de Fase 2</div>
          <ul style="margin:8px 0 0;padding-left:16px;font-size:12.6px;display:flex;flex-direction:column;gap:5px;color:rgba(255,255,255,0.9);">
            <li>Culminar estudio diagnóstico de Fase 1 (16 sem.)</li>
            <li>Verificar conectividad y parque de equipos reales</li>
            <li>Estudio de mercado y licenciamiento legal</li>
            <li>Estructuración presupuestal y contractual propia</li>
          </ul>
        </div>
      </div>

      <div class="grid-3">
        ${D.phase2Components.map((c, idx) => `<div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <span class="badge badge-teal">Componente 0${idx + 1}</span>
          </div>
          <strong style="font-size:15px;color:var(--text);">${esc(c.component)}</strong>
          <p style="font-size:12.6px;color:var(--text-secondary);margin-top:4px;">${esc(c.scope)}</p>
        </div>`).join("")}
      </div>

      <div class="card">
        <div class="card-header"><div><div class="card-title">Condiciones técnicas y fuentes institucionales de respaldo</div><div class="card-subtitle">Lineamientos obligatorios (págs. 15 y 24)</div></div></div>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:12.8px;color:var(--text-secondary);">
          <li><strong>Derechos de autor:</strong> No se deben alojar copias de libros protegidos sin las licencias correspondientes.</li>
          <li><strong>Acceso rural offline:</strong> Priorizar recursos descargables autorizados y plataformas de bajo consumo de datos.</li>
          <li><strong>Analítica agregada:</strong> Seguimiento de utilización sin exponer identidad ni registros individuales de menores.</li>
          ${D.institutionalSources.map(s => `<li>${esc(s)}</li>`).join("")}
        </ul>
      </div>
    </div>`;
  }

  /* =====================================================================
     MODALS: Edit Field Data / Add Priority Row / Import-Export JSON-CSV
     ===================================================================== */
  function openFieldDataModal() {
    const p = state.obsFilters.periodo;
    const rows = D.kpis.filter(k => k.id !== "brecha").map(k => {
      const rec = ((state.customKPIs || {})[p] || {})[k.id] || {};
      return `<div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--border);">
        <div style="font-size:12px;"><strong>${esc(k.name)}</strong><div style="font-size:10.5px;color:var(--text-muted);">${esc(k.unit)}</div></div>
        <div class="field" style="min-width:0;"><input type="number" step="0.1" placeholder="Urbano" data-kpi-id="${k.id}" data-kpi-zone="urbano" value="${rec.urbano ?? ""}" /></div>
        <div class="field" style="min-width:0;"><input type="number" step="0.1" placeholder="Rural" data-kpi-id="${k.id}" data-kpi-zone="rural" value="${rec.rural ?? ""}" /></div>
      </div>`;
    }).join("");

    openModal(`Registrar valores de campo — ${p}`, `
      <p style="font-size:12.5px;color:var(--text-secondary);">Ingresa los resultados reales agregados para <strong>${esc(p)}</strong>. Se guardan localmente en tu navegador y activan el modo <em>"Mis datos de campo"</em>. Deja en blanco lo que aún no haya sido medido.</p>
      <div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:8px;font-size:10.5px;font-weight:700;text-transform:uppercase;color:var(--text-muted);padding-bottom:4px;border-bottom:1px solid var(--border-strong);">
        <span>Indicador KPI</span><span>Urbano</span><span>Rural</span>
      </div>
      <div>${rows}</div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="btnCancelKpi">Cancelar</button>
        <button type="button" class="btn btn-primary btn-sm" id="btnSaveKpi">Guardar y activar</button>
      </div>
    `, body => {
      body.querySelector("#btnCancelKpi").addEventListener("click", closeModal);
      body.querySelector("#btnSaveKpi").addEventListener("click", () => {
        if (!state.customKPIs[p]) state.customKPIs[p] = {};
        body.querySelectorAll("[data-kpi-id]").forEach(inp => {
          const id = inp.getAttribute("data-kpi-id");
          const z = inp.getAttribute("data-kpi-zone");
          const v = inp.value.trim() === "" ? null : parseFloat(inp.value);
          if (!state.customKPIs[p][id]) state.customKPIs[p][id] = { urbano: null, rural: null };
          state.customKPIs[p][id][z] = Number.isFinite(v) ? v : null;
        });
        state.dataMode = "custom";
        saveState();
        closeModal();
        render();
        toast(`Valores de ${p} guardados localmente.`);
      });
    });
  }

  function openPriorityModal(existingRow) {
    const r = existingRow || { id: "row_" + Date.now(), name: "", zone: "Rural", comprension: 60, bibliografico: 60, tecnologico: 60, territorial: 60, institucional: 50, familiar: 50 };
    const sliders = D.prioritizationWeights.map(w => {
      const hint = (w.key === "institucional" || w.key === "familiar")
        ? "0 = baja · 100 = alta (menor valor = mayor prioridad)"
        : "0 = baja necesidad · 100 = alta necesidad";
      return `
      <div class="field">
        <label>${esc(w.label)} (${w.weight}%) — <strong id="lbl_${w.key}">${r[w.key]}</strong>/100</label>
        <input type="range" min="0" max="100" step="5" value="${r[w.key]}" data-prio-k="${w.key}" style="accent-color:var(--primary);" />
        <span style="font-size:10px;color:var(--text-muted);">${hint}</span>
      </div>`;
    }).join("");

    openModal(existingRow ? "Editar sede / institución" : "Agregar sede / institución al simulador", `
      <div class="grid-2">
        <div class="field"><label>Nombre</label><input type="text" id="prioName" placeholder="Ej. IE Rural San Adolfo" value="${esc(r.name)}" /></div>
        <div class="field"><label>Zona</label><select id="prioZone"><option value="Rural" ${r.zone === "Rural" ? "selected" : ""}>Rural</option><option value="Urbano" ${r.zone === "Urbano" ? "selected" : ""}>Urbano</option></select></div>
      </div>
      <div class="grid-2">${sliders}</div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="btnPrioCancel">Cancelar</button>
        <button type="button" class="btn btn-primary btn-sm" id="btnPrioSave">Guardar</button>
      </div>
    `, body => {
      body.querySelectorAll("[data-prio-k]").forEach(inp => {
        inp.addEventListener("input", () => {
          body.querySelector("#lbl_" + inp.getAttribute("data-prio-k")).textContent = inp.value;
        });
      });
      body.querySelector("#btnPrioCancel").addEventListener("click", closeModal);
      body.querySelector("#btnPrioSave").addEventListener("click", () => {
        const name = body.querySelector("#prioName").value.trim() || "Sede sin nombre";
        const zone = body.querySelector("#prioZone").value;
        const next = { id: r.id, name, zone };
        body.querySelectorAll("[data-prio-k]").forEach(inp => { next[inp.getAttribute("data-prio-k")] = parseInt(inp.value, 10); });
        if (existingRow) {
          state.priorityRows = state.priorityRows.map(x => x.id === r.id ? next : x);
        } else {
          state.priorityRows.push(next);
        }
        saveState();
        closeModal();
        render();
        toast("Matriz de priorización actualizada.");
      });
    });
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function openDataMenuModal() {
    openModal("Exportar, importar o reiniciar seguimiento", `
      <p style="font-size:12.8px;color:var(--text-secondary);">Todos tus cambios (estado de productos, pagos, checklists, matriz de priorización y datos de campo) se guardan en este navegador.</p>
      <div class="grid-2">
        <button type="button" class="btn btn-primary" id="btnExportJSON">Exportar respaldo JSON</button>
        <button type="button" class="btn btn-outline" id="btnExportCSV">Exportar productos CSV</button>
      </div>
      <div class="field">
        <label>Importar respaldo JSON</label>
        <input type="file" id="inpImportJSON" accept=".json,application/json" style="padding:8px;border:1px dashed var(--border-strong);border-radius:8px;" />
      </div>
      <div style="border-top:1px solid var(--border);padding-top:12px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12px;color:var(--text-muted);">Restaurar todos los controles a la línea base inicial del documento.</span>
        <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);border-color:#EFC2BF;" id="btnResetState">Reiniciar</button>
      </div>
    `, body => {
      body.querySelector("#btnExportJSON").addEventListener("click", () => {
        downloadFile("pitalito-lee-y-aprende-estado.json", JSON.stringify(state, null, 2), "application/json");
        toast("Respaldo JSON descargado.");
      });
      body.querySelector("#btnExportCSV").addEventListener("click", () => {
        const lines = ["Producto,Contenido,Semana,Formato,Estado"];
        D.contractProducts.forEach(p => {
          lines.push(`"${p.name}","${p.content}","${p.week}","${p.format}","${state.productStatus[p.id] || "pendiente"}"`);
        });
        downloadFile("pitalito-productos-seguimiento.csv", lines.join("\n"), "text/csv;charset=utf-8");
        toast("CSV de productos descargado.");
      });
      body.querySelector("#inpImportJSON").addEventListener("change", e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(String(reader.result));
            state = { ...clone(DEFAULT_STATE), ...imported };
            saveState();
            closeModal();
            render();
            toast("Respaldo JSON importado correctamente.");
          } catch {
            toast("Error: el archivo JSON no es válido.");
          }
        };
        reader.readAsText(file);
      });
      body.querySelector("#btnResetState").addEventListener("click", () => {
        state = clone(DEFAULT_STATE);
        saveState();
        closeModal();
        render();
        toast("Dashboard restaurado a la línea base oficial.");
      });
    });
  }

  /* =====================================================================
     BIND VIEW EVENTS
     ===================================================================== */
  function bindViewEvents(root) {
    root.querySelectorAll("[data-goto]").forEach(el => {
      el.addEventListener("click", () => {
        state.view = el.getAttribute("data-goto");
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    root.querySelectorAll("[data-territory]").forEach(el => {
      el.addEventListener("click", () => {
        state.selectedTerritory = el.getAttribute("data-territory");
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-pick-scenario]").forEach(el => {
      el.addEventListener("click", () => {
        state.scenario = el.getAttribute("data-pick-scenario");
        saveState();
        render();
        toast(`Escenario ${D.scenarios[state.scenario].name} seleccionado.`);
      });
    });

    root.querySelectorAll("[data-obs-filter]").forEach(sel => {
      sel.addEventListener("change", () => {
        state.obsFilters[sel.getAttribute("data-obs-filter")] = sel.value;
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-datamode]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.dataMode = btn.getAttribute("data-datamode");
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-obssub]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.obsSubtab = btn.getAttribute("data-obssub");
        saveState();
        render();
      });
    });

    const btnField = root.querySelector("#btnEnterFieldData");
    if (btnField) btnField.addEventListener("click", openFieldDataModal);

    root.querySelectorAll("[data-survey-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = btn.getAttribute("data-survey-q");
        state.surveyAnswers[q] = btn.getAttribute("data-survey-opt");
        saveState();
        render();
      });
    });

    const btnAddPrio = root.querySelector("#btnAddPriority");
    if (btnAddPrio) btnAddPrio.addEventListener("click", () => openPriorityModal(null));
    root.querySelectorAll("[data-edit-prio]").forEach(btn => {
      btn.addEventListener("click", () => {
        const row = state.priorityRows.find(r => r.id === btn.getAttribute("data-edit-prio"));
        if (row) openPriorityModal(row);
      });
    });
    root.querySelectorAll("[data-del-prio]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-prio");
        state.priorityRows = state.priorityRows.filter(r => r.id !== id);
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-prod-status]").forEach(sel => {
      sel.addEventListener("change", () => {
        state.productStatus[sel.getAttribute("data-prod-status")] = sel.value;
        saveState();
        render();
        toast("Estado de producto actualizado.");
      });
    });

    root.querySelectorAll("[data-pay-check]").forEach(chk => {
      chk.addEventListener("change", () => {
        state.paymentDone[chk.getAttribute("data-pay-check")] = chk.checked;
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-prot-check]").forEach(chk => {
      chk.addEventListener("change", () => {
        state.protectionChecked[chk.getAttribute("data-prot-check")] = chk.checked;
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-cdp-check]").forEach(chk => {
      chk.addEventListener("change", () => {
        state.cdpChecked[chk.getAttribute("data-cdp-check")] = chk.checked;
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-risk-flt]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.riskFilter = btn.getAttribute("data-risk-flt");
        saveState();
        render();
      });
    });

    C.bindTooltips(root);
  }

  /* =====================================================================
     RENDER
     ===================================================================== */
  function render() {
    syncChrome();
    const root = document.getElementById("viewContainer");
    const renderers = {
      resumen: renderResumen,
      territorio: renderTerritorio,
      observatorio: renderObservatorio,
      intervencion: renderIntervencion,
      presupuesto: renderPresupuesto,
      cronograma: renderCronograma,
      gobernanza: renderGobernanza,
      riesgos: renderRiesgos,
      fase2: renderFase2
    };
    const fn = renderers[state.view] || renderResumen;
    root.innerHTML = fn();
    bindViewEvents(root);
  }

  /* Global Chrome Events */
  document.querySelectorAll(".seg-btn[data-scenario]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.scenario = btn.getAttribute("data-scenario");
      saveState();
      render();
      toast(`Escenario activo: ${D.scenarios[state.scenario].name}`);
    });
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebarBackdrop").classList.toggle("open");
  });
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileMenu);
  document.getElementById("btnPrint").addEventListener("click", () => window.print());
  document.getElementById("btnDataMenu").addEventListener("click", openDataMenuModal);
  document.getElementById("btnExitDemo").addEventListener("click", () => {
    state.dataMode = "official";
    saveState();
    render();
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", e => {
    if (e.target.id === "modalBackdrop") closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });

  render();
})();
