/* ============================================================
   DATOS DEL PROYECTO
   Editá este bloque si cambian las consignas o las fases.
   ============================================================ */

const PHASES = [
  {
    id: "fase1",
    label: "Fase 1",
    name: "Configuración y Datos Iniciales",
    color: "var(--phase-1)",
    items: [
      { id: "f1-1", text: "Buscar la cotización oficial del dólar, registrar la fecha y guardar el link de la fuente." },
      { id: "f1-2", text: "Crear la pestaña “Tablas” en el Excel y cargar allí la cotización y datos auxiliares." },
    ],
  },
  {
    id: "fase2",
    label: "Fase 2",
    name: "Desarrollo Técnico en Excel",
    color: "var(--phase-2)",
    items: [
      { id: "f2-1", text: "Consigna 1: Formatear la tabla principal y aplicar Validación de Datos en la columna SEXO (“F” y “M”)." },
      { id: "f2-2", text: "Consigna 2: Calcular el Precio por Hora según Cargo, Área y Fecha de ingreso." },
      { id: "f2-3", text: "Consigna 3: Aplicar la herramienta Subtotales para calcular el total a pagar por Sexo." },
      { id: "f2-4", text: "Consigna 4: Calcular el monto total a pagar en Dólares vinculando la celda de cotización." },
      { id: "f2-group", type: "group", text: "Consignas 5, 6 y 7 — Gráficos: diseñar tres gráficos profesionales y bien titulados" },
      { id: "f2-5", sub: true, text: "Antigüedad promedio por área." },
      { id: "f2-6", sub: true, text: "Cantidad de Mujeres vs. Hombres." },
      { id: "f2-7", sub: true, text: "Área con mayor monto de sueldos en pesos." },
      { id: "f2-8", text: "Consigna 8: Calcular el promedio de días trabajados." },
      { id: "f2-9", text: "Consigna 9: Generar el listado filtrado combinado (Mujeres >10 semanas y Auditores ingresados < año 2000)." },
      { id: "f2-10", text: "Revisión Final: organizar y renombrar las hojas por número de consigna, revisar ortografía y configurar la escala de impresión." },
    ],
  },
  {
    id: "fase3",
    label: "Fase 3",
    name: "Storytelling y Producción Audiovisual",
    color: "var(--phase-3)",
    items: [
      { id: "f3-1", text: "Definir el rol (consultores internos/externos) y estructurar el guion/contexto de la empresa." },
      { id: "f3-2", text: "Diseñar la presentación visual asegurando coherencia total entre los gráficos del video y los del Excel." },
      { id: "f3-3", text: "Grabar la exposición garantizando la participación de todos los integrantes con audio y video claros." },
      { id: "f3-4", text: "Editar y controlar que la duración total esté estrictamente entre 5 y 7 minutos." },
      { id: "f3-5", text: "Si corresponde, incluir la declaración y documentación del uso responsable de Inteligencia Artificial." },
    ],
  },
  {
    id: "fase4",
    label: "Fase 4",
    name: "Entrega Final y Defensa",
    color: "var(--phase-4)",
    items: [
      { id: "f4-1", text: "Nombrar los archivos según el formato requerido: 1Dx_GrupoNúmero.xlsx y 1Dx_GrupoNúmero.mp4." },
      { id: "f4-2", text: "Subir el video a la nube (Drive/OneDrive) y configurar los permisos abiertos para todo público." },
      { id: "f4-3", text: "Subir el Excel y pegar el link del video en el aula virtual (UV) antes del 03/08/2026." },
      { id: "f4-4", text: "Repasar la lógica de las fórmulas y gráficos para la defensa oral individual frente a los docentes en agosto." },
    ],
  },
];

const DEFAULT_END_DATE = "2026-08-03";

/* ============================================================
   ALMACENAMIENTO LOCAL
   ============================================================ */

const STORAGE_KEYS = {
  tasks: "foda-tracker:tasks",
  dates: "foda-tracker:dates",
  group: "foda-tracker:group",
  collapsed: "foda-tracker:collapsed",
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* almacenamiento no disponible: la app sigue funcionando en memoria */
  }
}

let taskState = loadJSON(STORAGE_KEYS.tasks, {});
let collapsedState = loadJSON(STORAGE_KEYS.collapsed, {});
let dateState = loadJSON(STORAGE_KEYS.dates, null);

if (!dateState) {
  const today = new Date();
  dateState = {
    start: isoDate(today),
    end: DEFAULT_END_DATE,
  };
  saveJSON(STORAGE_KEYS.dates, dateState);
}

/* ============================================================
   UTILIDADES DE FECHA
   ============================================================ */

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDisplayDate(isoStr) {
  if (!isoStr) return "—";
  const [y, m, d] = isoStr.split("-");
  return `${d}/${m}/${y}`;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

/* ============================================================
   RENDERIZADO DE FASES
   ============================================================ */

const checkIconSVG = `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 8.5L6.2 11.5L13 4.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

function countCheckable(items) {
  return items.filter((i) => i.type !== "group");
}

function renderPhases() {
  const container = document.getElementById("phases");
  container.innerHTML = "";

  PHASES.forEach((phase, phaseIndex) => {
    const checkable = countCheckable(phase.items);
    const doneCount = checkable.filter((i) => taskState[i.id]).length;
    const pct = checkable.length ? Math.round((doneCount / checkable.length) * 100) : 0;
    const isCollapsed = !!collapsedState[phase.id];

    const card = document.createElement("section");
    card.className = "phase-card" + (isCollapsed ? " collapsed" : "");
    card.style.setProperty("--phase-color", phase.color);

    const head = document.createElement("div");
    head.className = "phase-head";
    head.innerHTML = `
      <div class="phase-head-left">
        <span class="phase-index">${phase.label}</span>
        <span class="phase-name">${phase.name}</span>
      </div>
      <div class="phase-head-right">
        <span class="phase-count">${doneCount}/${checkable.length}</span>
        <div class="phase-mini-track"><div class="phase-mini-fill" style="width:${pct}%"></div></div>
        <span class="chevron">▾</span>
      </div>
    `;
    head.addEventListener("click", () => {
      collapsedState[phase.id] = !collapsedState[phase.id];
      saveJSON(STORAGE_KEYS.collapsed, collapsedState);
      card.classList.toggle("collapsed");
    });

    const body = document.createElement("div");
    body.className = "phase-body";

    phase.items.forEach((item) => {
      if (item.type === "group") {
        const label = document.createElement("div");
        label.className = "group-label";
        label.textContent = item.text;
        body.appendChild(label);
        return;
      }

      const row = document.createElement("div");
      row.className = "task-row" + (item.sub ? " subtask-row" : "") + (taskState[item.id] ? " done" : "");
      row.style.setProperty("--phase-color", phase.color);
      row.innerHTML = `
        <span class="task-check">${checkIconSVG}</span>
        <span class="task-text">${item.text}</span>
      `;
      row.addEventListener("click", () => {
        taskState[item.id] = !taskState[item.id];
        saveJSON(STORAGE_KEYS.tasks, taskState);
        row.classList.toggle("done");
        updateHeaderStats();
        updatePhaseHeader(card, phase);
      });
      body.appendChild(row);
    });

    card.appendChild(head);
    card.appendChild(body);
    container.appendChild(card);
  });
}

function updatePhaseHeader(card, phase) {
  const checkable = countCheckable(phase.items);
  const doneCount = checkable.filter((i) => taskState[i.id]).length;
  const pct = checkable.length ? Math.round((doneCount / checkable.length) * 100) : 0;
  card.querySelector(".phase-count").textContent = `${doneCount}/${checkable.length}`;
  card.querySelector(".phase-mini-fill").style.width = pct + "%";
}

/* ============================================================
   ESTADÍSTICAS GENERALES (rulers)
   ============================================================ */

function updateHeaderStats() {
  // --- avance de trabajo ---
  let total = 0;
  let done = 0;
  PHASES.forEach((phase) => {
    const checkable = countCheckable(phase.items);
    total += checkable.length;
    done += checkable.filter((i) => taskState[i.id]).length;
  });
  const workPct = total ? Math.round((done / total) * 100) : 0;

  document.getElementById("workPercentLabel").textContent = workPct + "%";
  document.getElementById("workFill").style.width = workPct + "%";
  document.getElementById("workSub").textContent = `${done} de ${total} tareas completadas`;

  // --- tiempo transcurrido ---
  const start = new Date(dateState.start + "T00:00:00");
  const end = new Date(dateState.end + "T00:00:00");
  const today = new Date();
  const todayMidnight = new Date(isoDate(today) + "T00:00:00");

  let timePct = 0;
  if (end > start) {
    timePct = ((todayMidnight - start) / (end - start)) * 100;
  } else {
    timePct = todayMidnight >= start ? 100 : 0;
  }
  timePct = clamp(Math.round(timePct), 0, 100);

  document.getElementById("timePercentLabel").textContent = timePct + "%";
  document.getElementById("timeFill").style.width = timePct + "%";
  document.getElementById("timeMarker").style.left = timePct + "%";
  document.getElementById("dateStartLabel").textContent = formatDisplayDate(dateState.start);
  document.getElementById("dateEndLabel").textContent = formatDisplayDate(dateState.end);
}

/* ============================================================
   CONFIGURACIÓN (panel de fechas y grupo)
   ============================================================ */

function initSettings() {
  const toggle = document.getElementById("settingsToggle");
  const panel = document.getElementById("settingsPanel");
  const startInput = document.getElementById("dateStart");
  const endInput = document.getElementById("dateEnd");
  const resetBtn = document.getElementById("resetBtn");
  const groupInput = document.getElementById("groupLabel");

  startInput.value = dateState.start;
  endInput.value = dateState.end;
  groupInput.value = loadJSON(STORAGE_KEYS.group, "Grupo —");

  toggle.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
  });

  startInput.addEventListener("change", () => {
    dateState.start = startInput.value || dateState.start;
    saveJSON(STORAGE_KEYS.dates, dateState);
    updateHeaderStats();
  });

  endInput.addEventListener("change", () => {
    dateState.end = endInput.value || dateState.end;
    saveJSON(STORAGE_KEYS.dates, dateState);
    updateHeaderStats();
  });

  groupInput.addEventListener("change", () => {
    saveJSON(STORAGE_KEYS.group, groupInput.value);
  });

  resetBtn.addEventListener("click", () => {
    const ok = confirm("¿Reiniciar todas las tareas marcadas? Esta acción no se puede deshacer.");
    if (!ok) return;
    taskState = {};
    saveJSON(STORAGE_KEYS.tasks, taskState);
    renderPhases();
    updateHeaderStats();
  });
}

/* ============================================================
   INICIO
   ============================================================ */

renderPhases();
updateHeaderStats();
initSettings();
