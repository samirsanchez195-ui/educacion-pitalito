# Pitalito Lee y Aprende — Dashboard Municipal

Dashboard interactivo de implementación, seguimiento y presentación del proyecto técnico institucional **Pitalito Lee y Aprende** (*Estudio pedagógico de viabilidad lectora, alfabetización digital y acceso al conocimiento en niños, niñas y adolescentes del municipio de Pitalito, Huila*).

## Cómo abrirlo
Abre directamente [`dashboard/index.html`](dashboard/index.html) en cualquier navegador moderno. Funciona **100 % sin conexión** (sin dependencias externas ni servidores requeridos).

Opcionalmente, puedes servirlo en local con Python:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory dashboard
```

Y abrir `http://127.0.0.1:8765/`.

## Despliegue (Vercel / GitHub Pages)
- **Vercel:** El archivo [`vercel.json`](vercel.json) configura automáticamente `"framework": null` y `"outputDirectory": "dashboard"` para servir el dashboard directamente en la raíz `/` sin paso de build. (Si configuraste manualmente `Root Directory` en Vercel, déjalo vacío / en `.` o usa `dashboard`.)
- **GitHub Pages:** El archivo [`index.html`](index.html) en la raíz redirige automáticamente a `./dashboard/index.html`.

## Módulos incluidos
1. **Resumen Ejecutivo** — Cifras oficiales verificadas (16 IE oficiales, 160 sedes, 25.835 estudiantes oficiales, 6.075 modelos flexibles y 2.885 equipos rurales).
2. **Territorio y Población** — Mapa esquemático de referencia (cabecera urbana y 8 corregimientos rurales), 5 grupos de edad (5–17 años), muestra preliminar y matriz de estratificación.
3. **Observatorio KPI** — 10 KPIs prioritarios con sus fórmulas, filtros y 3 modos de datos (*Línea base oficial pendiente*, *Mis datos de campo* y *Vista previa simulada*).
4. **Plan de Intervención** — 7 líneas estratégicas, 4 proyectos sugeridos, plataformas recomendadas y simulador de matriz de priorización (100 %).
5. **Presupuesto y Escenarios** — Comparativo entre Básico ($205 M), Intermedio ★ ($312 M) e Integral ($425 M), honorarios del equipo ($158 M) y esquema de 5 pagos.
6. **Cronograma y Productos** — Diagrama de Gantt de 16 semanas y seguimiento editable de los 6 productos exigibles.
7. **Gobernanza y Contratación** — Organigrama municipal, marco normativo, tipos de oferentes y checklist PAA/CDP.
8. **Riesgos y Protección** — Matriz de riesgos contractuales y controles de protección de datos de menores (Ley 1581 de 2012).
9. **Fase 2: Biblioteca Digital Laboyana** — Proyección futura excluida del contrato inicial ($312 M).
