/* =====================================================================
   Pitalito Lee y Aprende — Base de datos verificada del documento (44 págs.)
   Nota metodológica estricta: NO se inventan resultados de campo ni
   porcentajes de cumplimiento previos al levantamiento real.
   ===================================================================== */

window.PITALITO_DATA = {
  project: {
    name: "Pitalito Lee y Aprende",
    subtitle: "Estudio pedagógico de viabilidad lectora, alfabetización digital y acceso al conocimiento",
    nature: "Estudio técnico, pedagógico y territorial",
    entity: "Alcaldía Municipal de Pitalito",
    dependency: "Secretaría de Educación Municipal",
    coverage: "Todo el municipio (urbano, rural y centros poblados)",
    population: "Niños, niñas y adolescentes de 5 a 17 años",
    sector: "Instituciones oficiales y privadas (+ población desescolarizada)",
    durationRef: "16 semanas",
    dateRef: "Diciembre de 2026",
    modality: "Consultoría especializada — Concurso de méritos (por verificar jurídicamente)",
    pdm: "El Gobierno de la Gente, Pitalito 2024–2027",
    centralQuestion: "¿Cuáles son las condiciones pedagógicas, sociales, bibliográficas y tecnológicas que determinan el nivel de desarrollo lector y la apropiación de las TIC de los niños, niñas y adolescentes entre 5 y 17 años del municipio de Pitalito, y qué estrategias permitirían mejorar sus competencias de lectura, comprensión y aprendizaje autónomo?",
    generalObjective: "Determinar las condiciones de viabilidad lectora, comprensión textual, acceso a recursos bibliográficos y apropiación de herramientas tecnológicas de niños, niñas y adolescentes de Pitalito, mediante un estudio pedagógico diferenciado entre las zonas urbanas y rurales, que permita identificar necesidades, oportunidades y estrategias de intervención para fortalecer las competencias lectoras, el aprendizaje autónomo y el uso responsable de las TIC.",
    specificObjectives: [
      "Caracterizar los niveles de lectura y comprensión textual por grupos de edad y nivel educativo.",
      "Identificar las diferencias de acceso y aprovechamiento de libros, bibliotecas y recursos digitales entre población urbana y rural.",
      "Evaluar los hábitos lectores dentro y fuera de las instituciones educativas.",
      "Identificar las condiciones de conectividad, disponibilidad de dispositivos y alfabetización digital.",
      "Determinar las principales dificultades de comprensión, interpretación, análisis y producción textual.",
      "Establecer estrategias para integrar bibliotecas físicas, digitales y plataformas educativas.",
      "Diseñar un sistema de indicadores para medir avances y resultados de las intervenciones."
    ]
  },

  /* Datos oficiales documentados (págs. 4, 19, 37) */
  officialStats: {
    ieOficiales: 16,
    ieRurales: 10,
    ieUrbanas: 6,
    sedesEducativas: 160,
    corregimientos: 8,
    comunasUrbanas: 4,
    estudiantesOficiales: 25835,
    estudiantesOficialesCorte: "Junio de 2026",
    modelosFlexibles2025: 6075,
    modelosFlexiblesPct: 22,
    equiposRurales2026: 2885,
    estudiantesRuralesRef: 10793,
    ratioEstudiantesEquipo: 3.7,
    sourceDocs: [
      "Secretaría de Educación Municipal de Pitalito (corte junio 2026)",
      "Plan Territorial de Gestión Integral del Riesgo Escolar 2026–2027",
      "Estudio de insuficiencia educativa municipal 2025",
      "Inventario tecnológico rural municipal 2026"
    ]
  },

  /* Distribución territorial para planeación de campo (págs. 4–5, no delimitación catastral) */
  territories: [
    {
      id: "cabecera",
      name: "Cabecera Municipal de Pitalito",
      zone: "Urbano",
      subdivision: "4 comunas urbanas",
      x: 315, y: 215,
      note: "Concentra una proporción importante de la matrícula oficial y la oferta de instituciones privadas.",
      vars: ["Acceso a bibliotecas escolares y públicas", "Disponibilidad de libros en el hogar", "Uso de celulares, computadores y tabletas", "Tiempo dedicado a redes sociales frente a lectura", "Comprensión de textos físicos y digitales", "Acompañamiento familiar y docente"]
    },
    {
      id: "bruselas",
      name: "Bruselas",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 155, y: 295,
      note: "Punto de referencia territorial rural para el levantamiento de información en centros poblados y veredas.",
      vars: ["Distancia entre hogares, escuelas y bibliotecas", "Disponibilidad de libros y material pedagógico", "Acceso a internet y estabilidad de conectividad", "Uso de contenidos educativos sin conexión"]
    },
    {
      id: "criollo",
      name: "Criollo",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 245, y: 120,
      note: "Corregimiento rural incluido en la cobertura ampliada de los 8 corregimientos del escenario intermedio.",
      vars: ["Disponibilidad de dispositivos por hogar", "Acompañamiento pedagógico y docentes", "Dificultades de transporte", "Maletas viajeras / bibliotecas itinerantes"]
    },
    {
      id: "regueros",
      name: "Regueros",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 410, y: 118,
      note: "Corregimiento rural contemplado en el trabajo de campo diferenciado.",
      vars: ["Estabilidad de conectividad", "Modelos educativos flexibles / multigrado", "Acceso a material físico actualizado"]
    },
    {
      id: "guacacallo",
      name: "Guacacallo",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 455, y: 205,
      note: "Punto de referencia rural en el sector oriental del municipio.",
      vars: ["Disponibilidad de equipos operativos", "Uso de contenidos offline", "Participación familiar y comunitaria"]
    },
    {
      id: "chillurco",
      name: "Chillurco",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 255, y: 315,
      note: "Corregimiento rural incluido en la planeación de campo territorial.",
      vars: ["Distancia a espacios de lectura", "Transporte escolar y acceso", "Bibliotecas itinerantes"]
    },
    {
      id: "palmarito",
      name: "Palmarito",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 365, y: 310,
      note: "Corregimiento rural con inclusión de sedes anexas y veredas.",
      vars: ["Recursos físicos por sede", "Acompañamiento docente", "Acceso digital efectivo"]
    },
    {
      id: "la_laguna",
      name: "La Laguna",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 195, y: 195,
      note: "Corregimiento rural de atención prioritaria para análisis de conectividad y dispersión.",
      vars: ["Conectividad y operación sin línea", "Sedes multigrado", "Disponibilidad de libros infantiles y juveniles"]
    },
    {
      id: "charguayaco",
      name: "Charguayaco",
      zone: "Rural",
      subdivision: "Corregimiento",
      x: 495, y: 138,
      note: "Corregimiento rural incluido en la cobertura de los 8 corregimientos.",
      vars: ["Logística de desplazamiento", "Disponibilidad de dispositivos por estudiante", "Colecciones rotativas"]
    }
  ],

  /* Segmentación pedagógica (pág. 2) */
  ageSegments: [
    { range: "5–6 años", stage: "Primera infancia y transición", focus: "Reconocimiento de letras, conciencia fonológica, vocabulario, narración oral e iniciación a la lectura.", color: "#0F4C3A" },
    { range: "7–9 años", stage: "Primaria inicial", focus: "Fluidez lectora, comprensión literal, construcción de vocabulario y lectura guiada.", color: "#1D6E7C" },
    { range: "10–11 años", stage: "Primaria avanzada", focus: "Comprensión inferencial, identificación de ideas principales y capacidad de resumir.", color: "#3B4F8A" },
    { range: "12–14 años", stage: "Adolescencia inicial", focus: "Lectura crítica, interpretación de argumentos, pensamiento analítico y alfabetización informacional.", color: "#C26D2E" },
    { range: "15–17 años", stage: "Adolescencia avanzada", focus: "Lectura académica, investigación, evaluación de fuentes, producción escrita y autonomía intelectual.", color: "#7C3D12" }
  ],

  /* Parámetros muestrales preliminares (págs. 21–22) */
  sampleParams: {
    confianza: "95 %",
    margenError: "5 %",
    proporcionEsperada: "50 %",
    deff: "1,5",
    noRespuesta: "10 %",
    muestraGeneral: 640,
    muestraRecomendada: 1280,
    urbanoRec: 640,
    ruralRec: 640
  },

  stratification: [
    { variable: "Territorio", values: "Urbano / Rural" },
    { variable: "Sector", values: "Oficial / Privado" },
    { variable: "Edad", values: "5–6 / 7–9 / 10–11 / 12–14 / 15–17" },
    { variable: "Escolaridad", values: "Transición / Primaria / Secundaria / Media" },
    { variable: "Contexto", values: "Escolarizado / No escolarizado" },
    { variable: "Acceso digital", values: "Alto / Intermedio / Limitado / Sin acceso" }
  ],

  /* Escenarios presupuestales (págs. 33–35) — en millones de COP */
  scenarios: {
    basico: {
      id: "basico",
      name: "Básico",
      tag: "Línea base municipal inicial",
      totalM: 205,
      totalCOP: 205000000,
      sample: 640,
      sampleNote: "640 participantes de referencia",
      instituciones: "Selección representativa",
      rural: "Muestra seleccionada",
      familias: "Muestra",
      evaluacionLectora: "Sí",
      diagnosticoTIC: "Sí",
      dashboard: "Básico",
      cartografia: "Municipal",
      dofa: "Sí",
      duracion: "14–16 semanas",
      utilidad: "Línea base municipal inicial",
      recommended: false
    },
    intermedio: {
      id: "intermedio",
      name: "Intermedio",
      tag: "Escenario recomendado",
      totalM: 312,
      totalCOP: 312000000,
      sample: 1280,
      sampleNote: "640 urbanos + 640 rurales",
      instituciones: "Cobertura ampliada",
      rural: "Ocho corregimientos",
      familias: "Ampliada",
      evaluacionLectora: "Sí",
      diagnosticoTIC: "Sí",
      dashboard: "Completo",
      cartografia: "Territorial",
      dofa: "Sí",
      duracion: "16 semanas",
      utilidad: "Comparación territorial y sectorial ampliada",
      recommended: true
    },
    integral: {
      id: "integral",
      name: "Integral",
      tag: "Mayor cobertura y profundidad",
      totalM: 425,
      totalCOP: 425000000,
      sample: 1800,
      sampleNote: "1.800 participantes de referencia",
      instituciones: "Cobertura intensiva",
      rural: "Cobertura territorial intensiva",
      familias: "Ampliada",
      evaluacionLectora: "Sí",
      diagnosticoTIC: "Sí",
      dashboard: "Avanzado",
      cartografia: "Detallada por sedes",
      dofa: "Sí",
      duracion: "20 semanas",
      utilidad: "Mayor cobertura y profundidad territorial",
      recommended: false
    }
  },

  budgetBreakdown: [
    { component: "Equipo profesional", basico: 108, intermedio: 158, integral: 205 },
    { component: "Trabajo de campo y logística", basico: 25, intermedio: 45, integral: 72 },
    { component: "Instrumentos y materiales", basico: 8, intermedio: 12, integral: 17 },
    { component: "Tecnología y dashboard", basico: 18, intermedio: 28, integral: 38 },
    { component: "Análisis estadístico y cartografía", basico: 12, intermedio: 18, integral: 25 },
    { component: "Socialización y validación", basico: 6, intermedio: 8, integral: 12 },
    { component: "Administración, indirectos y tributarios", basico: 18, intermedio: 28, integral: 36 },
    { component: "Contingencia presupuestal estimada", basico: 10, intermedio: 15, integral: 20 }
  ],

  /* Estructura de costos del equipo interdisciplinario (Escenario Intermedio = $158M, pág. 35) */
  teamCosts: [
    { role: "Director del proyecto", dedication: "4 meses", amount: 32000000, resp: "Responde por la calidad y cumplimiento de los productos." },
    { role: "Profesionales de trabajo de campo", dedication: "Equipo y periodo de aplicación", amount: 28000000, resp: "Ejecuta las actividades de recolección en territorio urbano y rural." },
    { role: "Coordinador pedagógico", dedication: "4 meses", amount: 24000000, resp: "Valida los instrumentos y los criterios de evaluación." },
    { role: "Especialista en evaluación lectora", dedication: "3 meses", amount: 18000000, resp: "Diseña y revisa las pruebas y rúbricas por edad." },
    { role: "Coordinador de campo", dedication: "3 meses", amount: 15000000, resp: "Supervisa la operación logística y territorial urbano-rural." },
    { role: "Estadístico / metodólogo", dedication: "2 meses", amount: 12000000, resp: "Define la muestra y valida la representatividad." },
    { role: "Analista de datos", dedication: "3 meses", amount: 12000000, resp: "Procesa, depura y anonimiza los datos." },
    { role: "Desarrollador de dashboard", dedication: "2 meses", amount: 12000000, resp: "Entrega el dashboard municipal funcional e interoperable." },
    { role: "Especialista SIG y cartografía", dedication: "2 meses", amount: 5000000, resp: "Construye los mapas territoriales de cobertura y brechas." }
  ],

  /* Esquema de pagos propuesto (Escenario Intermedio = $312M, pág. 41) */
  paymentSchedule: [
    { id: 1, condition: "Aprobación del plan metodológico", pct: 20, value: 62400000, linkedProduct: "Producto 1 (Semana 2)" },
    { id: 2, condition: "Validación de instrumentos y piloto", pct: 20, value: 62400000, linkedProduct: "Producto 2 (Semana 4)" },
    { id: 3, condition: "Entrega y aprobación del trabajo de campo", pct: 25, value: 78000000, linkedProduct: "Producto 3 (Semana 8)" },
    { id: 4, condition: "Aprobación de análisis y dashboard", pct: 20, value: 62400000, linkedProduct: "Productos 4–5 (Sem. 11–14)" },
    { id: 5, condition: "Aprobación del informe final y socialización", pct: 15, value: 46800000, linkedProduct: "Producto 6 (Semana 16)" }
  ],

  /* Cronograma institucional de 16 semanas (pág. 29) */
  schedule: [
    { id: 1, activity: "Instalación de mesa técnica", start: 1, end: 1, label: "Sem 1", owner: "Alcaldía y Secretaría", phase: 1 },
    { id: 2, activity: "Consolidación de bases educativas", start: 1, end: 2, label: "Sem 1–2", owner: "Secretaría de Educación", phase: 1 },
    { id: 3, activity: "Diseño y validación de instrumentos", start: 2, end: 3, label: "Sem 2–3", owner: "Equipo pedagógico", phase: 1 },
    { id: 4, activity: "Selección de muestra", start: 3, end: 3, label: "Sem 3", owner: "Estadística", phase: 1 },
    { id: 5, activity: "Aplicación piloto", start: 4, end: 4, label: "Sem 4", owner: "Coordinación de campo", phase: 2 },
    { id: 6, activity: "Trabajo de campo urbano y rural", start: 5, end: 8, label: "Sem 5–8", owner: "Equipo de investigación", phase: 2 },
    { id: 7, activity: "Procesamiento de información", start: 9, end: 10, label: "Sem 9–10", owner: "Analítica de datos", phase: 3 },
    { id: 8, activity: "Diagnóstico territorial", start: 10, end: 11, label: "Sem 10–11", owner: "Equipo técnico", phase: 3 },
    { id: 9, activity: "Formulación de intervenciones", start: 12, end: 13, label: "Sem 12–13", owner: "Equipo interdisciplinario", phase: 4 },
    { id: 10, activity: "Elaboración de dashboard e informes", start: 13, end: 14, label: "Sem 13–14", owner: "Equipo TIC", phase: 4 },
    { id: 11, activity: "Socialización y validación", start: 15, end: 15, label: "Sem 15", owner: "Mesa técnica", phase: 5 },
    { id: 12, activity: "Entrega institucional", start: 16, end: 16, label: "Sem 16", owner: "Dirección del proyecto", phase: 5 }
  ],

  /* 6 Productos exigibles del contrato (pág. 38) */
  contractProducts: [
    { id: "p1", name: "Producto 1", content: "Plan de trabajo, metodología, muestra y cronograma", week: "Semana 2", format: "PDF / DOCX", defaultStatus: "pendiente" },
    { id: "p2", name: "Producto 2", content: "Instrumentos validados y resultados del piloto", week: "Semana 4", format: "PDF / XLSX", defaultStatus: "pendiente" },
    { id: "p3", name: "Producto 3", content: "Informe de trabajo de campo y bases preliminares", week: "Semana 8", format: "PDF / XLSX / CSV", defaultStatus: "pendiente" },
    { id: "p4", name: "Producto 4", content: "Informe de resultados estadísticos y pedagógicos", week: "Semana 11", format: "PDF / XLSX", defaultStatus: "pendiente" },
    { id: "p5", name: "Producto 5", content: "Dashboard y cartografía municipal", week: "Semana 14", format: "Web / SIG / Documentación", defaultStatus: "pendiente" },
    { id: "p6", name: "Producto 6", content: "Informe final, plan de intervención y socialización", week: "Semana 16", format: "PDF / Paquete completo", defaultStatus: "pendiente" }
  ],

  /* 7 Entregables institucionales (págs. 31–32) */
  institutionalDeliverables: [
    { num: "01", title: "Informe ejecutivo municipal", format: "PDF", desc: "Diagnóstico general, hallazgos y recomendaciones para toma de decisiones." },
    { num: "02", title: "Estudio pedagógico completo", format: "PDF", desc: "Metodología, resultados, análisis de comprensión lectora y caracterización de población." },
    { num: "03", title: "Base de datos consolidada", format: "XLSX / CSV", desc: "Registros anonimizados, variables y resultados estadísticos." },
    { num: "04", title: "Dashboard municipal", format: "Interactivo", desc: "Indicadores de lectura, TIC, bibliotecas y brechas territoriales." },
    { num: "05", title: "Atlas territorial educativo", format: "PDF / SIG", desc: "Distribución de necesidades y cobertura de recursos." },
    { num: "06", title: "Plan de intervención", format: "Documento técnico", desc: "Programas, metas, responsables, presupuesto y seguimiento." },
    { num: "07", title: "Propuesta de sostenibilidad", format: "Institucional", desc: "Estrategia de continuidad, financiación y evaluación a mediano plazo." }
  ],

  /* 12 Entregables del estudio (pág. 14) */
  studyDeliverables: [
    "Documento de caracterización educativa y pedagógica.",
    "Diagnóstico de competencias lectoras por edades y grados.",
    "Comparativo de condiciones urbano-rurales.",
    "Inventario de bibliotecas, libros y recursos digitales.",
    "Diagnóstico de conectividad y apropiación tecnológica.",
    "Mapa territorial de necesidades educativas.",
    "Matriz de debilidades, oportunidades, fortalezas y amenazas (DOFA).",
    "Dashboard interactivo de indicadores.",
    "Plan de intervención pedagógica.",
    "Propuesta de fortalecimiento de bibliotecas físicas y digitales.",
    "Presupuesto estimado para la implementación.",
    "Sistema de seguimiento y evaluación de resultados."
  ],

  /* 10 KPIs prioritarios del Observatorio Municipal (págs. 11, 27) */
  kpis: [
    { id: "comprension", name: "Índice de comprensión lectora", formula: "Estudiantes que alcanzan el nivel esperado / evaluados × 100", unit: "%", target: "Mejora frente a línea base", demo: { M0: { urbano: 58, rural: 41 }, M1: { urbano: 62, rural: 47 }, M2: { urbano: 69, rural: 55 }, M3: { urbano: 76, rural: 64 } } },
    { id: "frecuencia", name: "Frecuencia lectora", formula: "Días promedio de lectura por semana", unit: "días/sem", target: "Incremento frente a línea base", max: 7, demo: { M0: { urbano: 2.9, rural: 2.1 }, M1: { urbano: 3.3, rural: 2.6 }, M2: { urbano: 3.9, rural: 3.3 }, M3: { urbano: 4.5, rural: 4.0 } } },
    { id: "habito", name: "Índice de hábito lector", formula: "Estudiantes con lectura voluntaria recurrente / evaluados × 100", unit: "%", target: "Incremento frente a línea base", demo: { M0: { urbano: 36, rural: 24 }, M1: { urbano: 41, rural: 30 }, M2: { urbano: 49, rural: 40 }, M3: { urbano: 58, rural: 50 } } },
    { id: "bibliografica", name: "Disponibilidad bibliográfica", formula: "Libros disponibles / estudiantes", unit: "libros/est", target: "Mejora según necesidades", max: 10, demo: { M0: { urbano: 3.4, rural: 1.6 }, M1: { urbano: 3.9, rural: 2.4 }, M2: { urbano: 4.8, rural: 3.5 }, M3: { urbano: 5.8, rural: 4.6 } } },
    { id: "uso_bib", name: "Uso de bibliotecas", formula: "Usuarios activos / población estudiantil × 100", unit: "%", target: "Incremento de usuarios activos", demo: { M0: { urbano: 31, rural: 18 }, M1: { urbano: 36, rural: 25 }, M2: { urbano: 45, rural: 36 }, M3: { urbano: 55, rural: 48 } } },
    { id: "acceso_dig", name: "Acceso digital", formula: "Estudiantes con acceso efectivo a recursos digitales / evaluados × 100", unit: "%", target: "Mejora de acceso efectivo", demo: { M0: { urbano: 64, rural: 29 }, M1: { urbano: 68, rural: 38 }, M2: { urbano: 75, rural: 50 }, M3: { urbano: 82, rural: 63 } } },
    { id: "aprop_tic", name: "Apropiación TIC", formula: "Estudiantes que completan competencias digitales / evaluados × 100", unit: "%", target: "Mejora de competencias", demo: { M0: { urbano: 46, rural: 23 }, M1: { urbano: 52, rural: 31 }, M2: { urbano: 61, rural: 44 }, M3: { urbano: 71, rural: 57 } } },
    { id: "part_fam", name: "Participación familiar", formula: "Familias participantes / familias convocadas × 100", unit: "%", target: "Incremento frente a línea base", demo: { M0: { urbano: 28, rural: 22 }, M1: { urbano: 35, rural: 30 }, M2: { urbano: 44, rural: 40 }, M3: { urbano: 54, rural: 50 } } },
    { id: "retencion", name: "Retención lectora", formula: "Estudiantes que mantienen el hábito entre mediciones / estudiantes iniciales × 100", unit: "%", target: "Sostenibilidad del hábito", demo: { M0: { urbano: null, rural: null }, M1: { urbano: 72, rural: 65 }, M2: { urbano: 78, rural: 73 }, M3: { urbano: 85, rural: 81 } } },
    { id: "brecha", name: "Brecha urbano-rural", formula: "Diferencia en puntos porcentuales entre resultados de ambas zonas (comprensión)", unit: "pp", target: "Reducción progresiva", invertGood: true, demo: { M0: { urbano: 58, rural: 41 }, M1: { urbano: 62, rural: 47 }, M2: { urbano: 69, rural: 55 }, M3: { urbano: 76, rural: 64 } } }
  ],

  /* 4 Momentos de seguimiento (pág. 27) */
  measurementMoments: [
    { id: "M0", label: "M0 · Línea base" },
    { id: "M1", label: "M1 · 6 meses" },
    { id: "M2", label: "M2 · 1 año" },
    { id: "M3", label: "M3 · Impacto 2 años" }
  ],

  /* 6 Dimensiones pedagógicas (pág. 5) */
  evalDimensions: [
    { dim: "Competencia lectora", measure: "Fluidez, precisión y comprensión", instrument: "Prueba de lectura" },
    { dim: "Comprensión crítica", measure: "Inferencias, argumentos y conclusiones", instrument: "Lectura analítica" },
    { dim: "Hábitos lectores", measure: "Frecuencia, tiempo y preferencias", instrument: "Encuesta" },
    { dim: "Acceso bibliográfico", measure: "Libros disponibles y uso de bibliotecas", instrument: "Inventario" },
    { dim: "Apropiación TIC", measure: "Manejo de plataformas y recursos digitales", instrument: "Prueba práctica" },
    { dim: "Acompañamiento", measure: "Participación de docentes y familias", instrument: "Entrevistas" }
  ],

  /* 4 Niveles de desarrollo lector (pág. 23) */
  readingLevels: [
    { level: "Inicial", desc: "Dificultades en habilidades fundamentales de lectura.", need: "Acompañamiento intensivo", color: "#B4342D", demoUrb: 14, demoRur: 26 },
    { level: "En desarrollo", desc: "Comprende información básica, pero presenta dificultades de interpretación.", need: "Refuerzo dirigido", color: "#C26D2E", demoUrb: 28, demoRur: 33 },
    { level: "Satisfactorio", desc: "Comprende, interpreta y organiza información acorde con su grado.", need: "Consolidación", color: "#1D6E7C", demoUrb: 41, demoRur: 31 },
    { level: "Avanzado", desc: "Analiza, contrasta, argumenta y produce conocimiento.", need: "Profundización", color: "#0F4C3A", demoUrb: 17, demoRur: 10 }
  ],

  /* 5 Prioridades TIC (págs. 6–7) */
  ticPriorities: [
    { id: 1, title: "Alfabetización digital básica", items: ["Manejo de computadores y tabletas", "Escritura y edición de documentos", "Búsqueda de información", "Organización de archivos", "Uso de plataformas educativas"] },
    { id: 2, title: "Lectura y aprendizaje digital", items: ["Lectura de libros electrónicos", "Uso de audiolibros", "Consulta de diccionarios digitales", "Comprensión de textos multimedia", "Elaboración de resúmenes y mapas conceptuales"] },
    { id: 3, title: "Pensamiento crítico", items: ["Diferenciar información confiable de falsa", "Reconocer publicidad y contenido engañoso", "Identificar fuentes y autores", "Contrastar diferentes documentos", "Uso ético de IA como apoyo sin sustituir la lectura"] },
    { id: 4, title: "Ciudadanía digital", items: ["Protección de datos personales", "Prevención del ciberacoso", "Manejo del tiempo frente a pantallas", "Respeto por derechos de autor", "Comunicación responsable en entornos digitales"] },
    { id: 5, title: "Creación de conocimiento", items: ["Elaboración de cuentos digitales", "Producción de podcasts de lectura", "Creación de revistas escolares", "Clubes de lectura virtuales", "Presentaciones y proyectos de investigación"] }
  ],

  /* Instrumento 1: Encuesta piloto (págs. 8–9) */
  pilotSurvey: [
    { q: "1. ¿Con qué frecuencia lees libros o textos por iniciativa propia?", options: ["Todos los días", "Varias veces por semana", "Una vez por semana", "Casi nunca", "Nunca"] },
    { q: "2. ¿Cuántos libros físicos tienes disponibles en tu hogar?", options: ["Ninguno", "Entre 1 y 5", "Entre 6 y 15", "Más de 15"] },
    { q: "3. ¿Tienes acceso a internet en tu hogar?", options: ["Sí, estable", "Sí, pero limitado", "Solo mediante datos móviles", "No tengo acceso"] },
    { q: "4. ¿Qué dispositivo utilizas principalmente para estudiar?", options: ["Computador", "Tableta", "Celular", "Ninguno"] },
    { q: "5. Cuando lees un texto, ¿puedes explicar su contenido con tus propias palabras?", options: ["Siempre", "Casi siempre", "Algunas veces", "Casi nunca", "Nunca"] },
    { q: "6. ¿Has utilizado una biblioteca digital?", options: ["Sí, frecuentemente", "Sí, algunas veces", "La conozco, pero no la utilizo", "No la conozco"] }
  ],

  /* 7 Líneas estratégicas de intervención (págs. 23–25) */
  interventionLines: [
    { id: 1, title: "Recuperación y fortalecimiento de competencias lectoras", goal: "Mejorar las capacidades de lectura y comprensión de los estudiantes que presenten dificultades.", actions: ["Jornadas de lectura diaria", "Talleres de comprensión textual", "Refuerzos para estudiantes con dificultades", "Lectura guiada por edades", "Clubes de lectura", "Producción de cuentos y textos propios", "Concursos de escritura y narración"] },
    { id: 2, title: "Fortalecimiento de bibliotecas escolares y comunitarias", goal: "Garantizar que los libros estén disponibles, actualizados y sean utilizados.", actions: ["Inventario municipal de colecciones", "Identificación de bibliotecas sin funcionamiento adecuado", "Recuperación de espacios de lectura", "Actualización de libros infantiles y juveniles", "Sistema de préstamo y seguimiento", "Maletas viajeras", "Jornadas de intercambio de libros"] },
    { id: 3, title: "Implementación de la Biblioteca Digital Laboyana", goal: "Desarrollar un entorno digital de acceso a contenidos educativos y bibliográficos (Fase 2).", badge: "Fase 2 — Excluida del contrato inicial", actions: ["Catálogo de libros por edades", "Literatura infantil, juvenil y audiolibros", "Materiales de lectura académica y diccionarios", "Recursos para docentes y actividades", "Acceso desde computadores, tabletas y celulares", "Alternativas de bajo consumo y descarga offline autorizada"] },
    { id: 4, title: "Apropiación responsable de las TIC", goal: "Convertir las herramientas tecnológicas en instrumentos de aprendizaje (complemento, no sustituto).", actions: ["Alfabetización digital (dispositivos y archivos)", "Investigación (fuentes confiables)", "Lectura digital (textos electrónicos)", "Inteligencia artificial (uso crítico y supervisado)", "Seguridad digital (privacidad y ciberacoso)", "Producción digital (podcasts, cuentos y revistas)", "Pensamiento crítico (verificación de noticias)"] },
    { id: 5, title: "Formación y cualificación docente", goal: "Programa de formación para docentes y bibliotecarios en 8 módulos.", actions: ["Estrategias de enseñanza de la lectura", "Evaluación de comprensión textual", "Metodologías activas de aprendizaje", "Integración de libros físicos y digitales", "Uso pedagógico de herramientas tecnológicas", "Alfabetización mediática e informacional", "Uso responsable de inteligencia artificial", "Inclusión educativa y diseño de materiales accesibles"] },
    { id: 6, title: "Participación de las familias (Leer en familia)", goal: "Fortalecer el acompañamiento lector en el hogar y la comunidad.", actions: ["Escuela de padres", "Rutinas de lectura en el hogar", "Préstamo de libros familiares", "Lectura compartida y narración oral", "Acompañamiento al uso de dispositivos", "Orientación para prevenir el consumo digital descontrolado"] },
    { id: 7, title: "Inclusión y equidad territorial", goal: "Priorizar las comunidades con mayores barreras de acceso.", actions: ["Bibliotecas itinerantes y colecciones rurales", "Dispositivos compartidos y contenidos offline", "Materiales accesibles y audiolibros", "Adaptaciones para discapacidad visual, auditiva y dificultades de aprendizaje", "Acompañamiento para población desescolarizada"] }
  ],

  /* 4 Proyectos específicos sugeridos (págs. 12–13) */
  suggestedProjects: [
    { name: "Proyecto 1. Pitalito lee", desc: "Clubes de lectura por edades, encuentros escolares, lectura en voz alta y participación de las familias." },
    { name: "Proyecto 2. Biblioteca Digital Laboyana", desc: "Plataforma municipal de recursos bibliográficos y contenidos educativos clasificados por edad, grado y competencia." },
    { name: "Proyecto 3. Bibliotecas que llegan al territorio", desc: "Maletas viajeras, bibliotecas itinerantes y recursos descargables para las sedes rurales." },
    { name: "Proyecto 4. Semilleros de conocimiento digital", desc: "Formación en investigación, lectura crítica, seguridad digital y creación de contenidos." }
  ],

  /* Plataformas digitales recomendadas (pág. 8) */
  recommendedPlatforms: [
    { name: "Biblioteca Nacional de Colombia", use: "Consulta y patrimonio bibliográfico" },
    { name: "Biblioteca Digital de Bogotá", use: "Lectura y recursos digitales" },
    { name: "Colombia Aprende", use: "Recursos educativos" },
    { name: "Maguaré", use: "Lectura, literatura y contenidos infantiles" },
    { name: "Biblioteca Digital Mundial", use: "Exploración de contenidos culturales e históricos" }
  ],

  /* Criterios de priorización de necesidades (pág. 26, suma = 100%) */
  prioritizationWeights: [
    { key: "comprension", label: "Dificultad de comprensión lectora", weight: 25, desc: "Estudiantes con dificultades significativas de lectura." },
    { key: "bibliografico", label: "Brecha de acceso bibliográfico", weight: 20, desc: "Carencia o desactualización de libros y espacios de lectura." },
    { key: "tecnologico", label: "Brecha tecnológica", weight: 20, desc: "Falta de conectividad, equipos operativos o alfabetización digital." },
    { key: "territorial", label: "Vulnerabilidad territorial", weight: 15, desc: "Dispersión rural, transporte y barreras geográficas." },
    { key: "institucional", label: "Capacidad institucional (viabilidad)", weight: 10, desc: "Viabilidad de ejecución; no debe penalizar a sedes con menos recursos." },
    { key: "familiar", label: "Participación familiar y comunitaria", weight: 10, desc: "Nivel de acompañamiento en el hogar y entorno comunitario." }
  ],

  /* Marco normativo (págs. 18, 39) */
  normativeFramework: [
    { ref: "Ley 115 de 1994", scope: "Pedagógico", application: "Desarrollo de competencias comunicativas, lectura y formación integral." },
    { ref: "Ley 1098 de 2006", scope: "Derechos", application: "Protección integral, derecho a la educación y acceso a recursos culturales y TIC." },
    { ref: "CONPES 4068 de 2021", scope: "Política Pública", application: "Política Nacional de Lectura, Escritura, Oralidad y Bibliotecas Escolares." },
    { ref: "PNLEO", scope: "Sectorial MEN", application: "Generación de capacidades, renovación pedagógica, acceso a materiales y movilización." },
    { ref: "Ley 1581 de 2012", scope: "Datos Personales", application: "Protección de datos personales, con especial cuidado de los datos de menores." },
    { ref: "Ley 2328 de 2023", scope: "Política de Estado", application: "Desarrollo integral de la infancia y adolescencia." },
    { ref: "Ley 80 de 1993 / Ley 1150 de 2007", scope: "Contratación", application: "Clasificación jurídica (consultoría art. 32) y estudio de concurso de méritos." },
    { ref: "Decreto 1082 de 2015", scope: "Contratación", application: "Estudios previos y análisis del sector (legal, comercial, financiero, organizacional, técnico y riesgos)." },
    { ref: "PDM Pitalito 2024–2027", scope: "Municipal", application: "Articulación con 'El Gobierno de la Gente, Pitalito 2024–2027' y continuidad 2027+." }
  ],

  /* Actores de gobernanza (pág. 30) */
  governanceActors: [
    "Alcaldía Municipal", "Secretaría de Educación", "Secretaría de Cultura",
    "Secretaría de Planeación", "Instituciones educativas oficiales", "Instituciones educativas privadas",
    "Bibliotecas públicas y escolares", "Docentes y directivos", "Padres de familia",
    "Organizaciones comunitarias", "Instituciones de educación superior", "Organizaciones culturales y tecnológicas"
  ],

  /* Tipos de oferentes (pág. 40) */
  bidderTypes: [
    { type: "Universidades", exp: "Investigación educativa y evaluación" },
    { type: "Firmas consultoras", exp: "Diagnósticos territoriales y educativos" },
    { type: "Empresas de investigación", exp: "Estudios estadísticos y sociales" },
    { type: "Equipos interdisciplinarios", exp: "Pedagogía, TIC y trabajo de campo" },
    { type: "Empresas de analítica", exp: "Procesamiento de información y dashboards" },
    { type: "Consorcios o uniones temporales", exp: "Integración de capacidades especializadas" }
  ],

  /* Pasos previos CDP / PAA (pág. 43) */
  cdpSteps: [
    "Identificar el proyecto de inversión al que se imputará el gasto.",
    "Verificar la inclusión en el Plan Anual de Adquisiciones (PAA).",
    "Determinar el rubro presupuestal.",
    "Establecer la fuente de financiación.",
    "Solicitar el Certificado de Disponibilidad Presupuestal (CDP).",
    "Definir, cuando corresponda, la programación presupuestal y el registro presupuestal.",
    "Verificar las obligaciones tributarias y contractuales aplicables."
  ],

  /* Riesgos contractuales (págs. 41–42) */
  contractualRisks: [
    { id: "r1", risk: "Baja participación de instituciones privadas", prob: "Media", impact: "Alto", mitigation: "Concertación y acuerdos de colaboración" },
    { id: "r2", risk: "Dificultad de acceso a veredas", prob: "Alta", impact: "Alto", mitigation: "Planificación logística territorial" },
    { id: "r3", risk: "Información de matrícula incompleta", prob: "Media", impact: "Alto", mitigation: "Cruce y validación de fuentes" },
    { id: "r4", risk: "Muestra insuficiente", prob: "Media", impact: "Alto", mitigation: "Supervisión estadística" },
    { id: "r5", risk: "Fallas tecnológicas", prob: "Media", impact: "Medio", mitigation: "Captura offline y copias de respaldo" },
    { id: "r6", risk: "Retrasos en aplicación", prob: "Media", impact: "Alto", mitigation: "Cronograma y supervisión" },
    { id: "r7", risk: "Exposición de datos de menores", prob: "Baja", impact: "Muy alto", mitigation: "Anonimización y controles de acceso" },
    { id: "r8", risk: "Instrumentos no adecuados por edad", prob: "Media", impact: "Alto", mitigation: "Validación y pilotaje" },
    { id: "r9", risk: "Entregables incompletos", prob: "Media", impact: "Alto", mitigation: "Matriz de aceptación contractual" }
  ],

  /* Salvaguardas obligatorias Ley 1581 de 2012 (pág. 31) */
  dataProtectionChecks: [
    "Consentimiento informado de padres o acudientes.",
    "Asentimiento de los niños y adolescentes, según edad y capacidad de comprensión.",
    "Tratamiento responsable de información personal.",
    "Anonimización de resultados individuales.",
    "Acceso restringido a bases de datos.",
    "Prohibición de publicar listados de estudiantes con dificultades.",
    "Protocolos de protección de imágenes y grabaciones.",
    "Procedimientos para comunicar situaciones que requieran acompañamiento institucional."
  ],

  /* Proyección Segunda Fase: Biblioteca Digital Laboyana (pág. 44) */
  phase2Components: [
    { component: "Plataforma digital", scope: "Portal municipal de lectura", icon: "globe" },
    { component: "Catálogo", scope: "Libros organizados por edad y grado", icon: "book" },
    { component: "Recursos", scope: "E-books, audiolibros y materiales educativos", icon: "headphones" },
    { component: "Acceso rural", scope: "Contenidos descargables y offline", icon: "wifi-off" },
    { component: "Analítica", scope: "Seguimiento de utilización agregada", icon: "chart" },
    { component: "Formación", scope: "Capacitación a docentes y bibliotecarios", icon: "users" },
    { component: "Accesibilidad", scope: "Recursos inclusivos para diversas capacidades", icon: "accessibility" }
  ],

  /* Fuentes institucionales (pág. 15) */
  institutionalSources: [
    "Secretaría de Educación de Pitalito: estadísticas, planes educativos y documentos de calidad.",
    "Plan Territorial de Gestión Integral del Riesgo Escolar 2026–2027: distribución territorial e infraestructura.",
    "Estudio de insuficiencia educativa 2026: modelos educativos flexibles y cobertura.",
    "ICFES – Pruebas Saber 3.°, 5.°, 7.° y 9.°: referentes de evaluación.",
    "Datos abiertos del Ministerio de Educación: estadísticas municipales de educación."
  ]
};
