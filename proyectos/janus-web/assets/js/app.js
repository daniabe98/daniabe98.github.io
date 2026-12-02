/*
 * Para desarrollar todo el JavaScript que da interactividad a esta página
 * web se utilizó inteligencia artificial (IA).
 * Generado desde catalog.js, simulation.js y ui.js. Edita esos módulos.
 */

const JANUS_CATALOG = (() => {
/*
 * El catálogo reúne los ejemplos que aparecen en la interfaz. Separar estos
 * datos de la presentación facilita explicar que un nombre conocido no
 * implica que la demo descargue o instale el programa real.
 */
// El formulario guarda id en las casillas y muestra name a la persona.
// Por ejemplo, chrome identifica Google Chrome también en los resultados
// y en el reintento. kind describe el papel del elemento en cada operación.
const OPERATION_CATALOG = {
  online: [
    { id: "7zip", name: "7-Zip", kind: "Programa de catálogo JANUS" },
    { id: "chrome", name: "Google Chrome", kind: "Programa de catálogo JANUS" },
    { id: "firefox", name: "Mozilla Firefox", kind: "Programa de catálogo JANUS" },
    { id: "vlc", name: "VLC media player", kind: "Programa de catálogo JANUS" },
    { id: "dnie", name: "DNIe", kind: "Programa de catálogo JANUS" }
  ],
  local: [
    { id: "opensc", name: "OpenSC", kind: "Instalador local ficticio · .msi" },
    { id: "card-reader", name: "Lector de tarjetas", kind: "Instalador local ficticio · .exe" },
    { id: "certificate-a", name: "Certificado de prueba A", kind: "Certificado ficticio · .cer" },
    { id: "certificate-b", name: "Certificado de prueba B", kind: "Certificado ficticio · .crt" }
  ],
  usb: [
    { id: "7zip", name: "7-Zip", kind: "Paquete de descarga ficticio" },
    { id: "chrome", name: "Google Chrome", kind: "Paquete de descarga ficticio" },
    { id: "firefox", name: "Mozilla Firefox", kind: "Paquete de descarga ficticio" },
    { id: "vlc", name: "VLC media player", kind: "Paquete de descarga ficticio" }
  ]
};

// La instalación completa combina tres programas habituales con todos los
// instaladores y certificados de muestra. Los valores elegidos aquí son los
// que aparecerán marcados al entrar; quien visita la demo puede cambiarlos.
// filter elige los programas y map añade el grupo a una copia de cada ficha.
// El operador ... reúne ambos grupos sin cambiar los catálogos de partida.
OPERATION_CATALOG.full = [
  ...OPERATION_CATALOG.online
    .filter((item) => ["7zip", "chrome", "vlc"].includes(item.id))
    .map((item) => ({
      ...item,
      kind: "Programa de catálogo · simulación ficticia",
      group: "Programas en línea",
      selectedByDefault: true
    })),
  ...OPERATION_CATALOG.local.map((item) => ({
    ...item,
    group: item.kind.includes("Certificado") ? "Certificados ficticios" : "Instaladores locales ficticios",
    selectedByDefault: item.id !== "certificate-b"
  }))
];

const OPERATION_DETAILS = {
  full: {
    title: "Instalación completa",
    description: "Combina programas del catálogo con instaladores y certificados de muestra. Puedes revisar y cambiar cada elemento antes de ejecutar."
  },
  online: {
    title: "Programas en línea",
    description: "Selecciona programas del catálogo JANUS para recorrer una instalación completamente simulada."
  },
  local: {
    title: "Programas locales",
    description: "Elige instaladores y certificados de muestra. Los nombres y archivos locales son ficticios."
  },
  usb: {
    title: "Descargas a USB",
    description: "Prepara una lista de paquetes y un destino USB ficticio; no se descargan ni escriben archivos."
  },
  update: {
    title: "Actualización global",
    description: "Representa una actualización general de aplicaciones sin solicitar una selección de programas."
  }
};

// El selector muestra estas etiquetas como ejemplos. Sus letras y su ruta
// forman parte del texto de la demo, no de una búsqueda de unidades reales.
const USB_DESTINATIONS = [
  { id: "drive-f", label: "Unidad USB (F:) · destino ficticio" },
  { id: "drive-g", label: "Unidad USB (G:) · destino ficticio" },
  { id: "janus-folder", label: "C:\\JANUS\\Descargados · destino ficticio" }
];

return { OPERATION_CATALOG, OPERATION_DETAILS, USB_DESTINATIONS };
})();

const JANUS_SIMULATION = (() => {
/*
 * Este módulo solo transforma una configuración en pasos y resultados de
 * ejemplo. El navegador espera entre etapas para que se pueda leer el
 * progreso; no llama a PowerShell, winget, instaladores ni dispositivos.
 */
function createSimulationPlan(operationId, selectedItems, destination) {
  // La actualización global no tiene casillas: el recorrido consta de
  // un paso general. Las otras opciones tienen un paso por elemento.
  if (operationId === "update") {
    return [{ id: "global-update", name: "Aplicaciones reconocidas", kind: "Actualización general simulada" }];
  }

  // En la instalación completa, selectedItems ya contiene solo las casillas
  // activas. Mantener su orden hace que progreso, registro y resumen coincidan.
  return selectedItems.map((item) => ({
    ...item,
    destination: operationId === "usb" ? destination : ""
  }));
}

function waitForStepOrAbort(signal) {
  return new Promise((resolve) => {
    // El mismo paso puede terminar por tiempo o por cancelación. Limpiar el
    // temporizador y el listener evita que una simulación ya cerrada conserve
    // trabajo pendiente en memoria.
    const finishStep = () => {
      window.clearTimeout(timeoutId);
      signal.removeEventListener("abort", finishStep);
      resolve();
    };

    const timeoutId = window.setTimeout(finishStep, 420);
    signal.addEventListener("abort", finishStep, { once: true });
    if (signal.aborted) finishStep();
  });
}

async function runSimulation(plan, onProgress, signal, options = {}) {
  const outcomes = [];

  for (let index = 0; index < plan.length; index += 1) {
    if (signal.aborted) return { cancelled: true, outcomes };

    const item = plan[index];
    // index empieza en cero, pero mostramos los pasos desde uno. En un
    // lote de cuatro, el primer aviso indica el paso 1 de 4 y un 25 %.
    const percent = Math.round(((index + 1) / plan.length) * 100);
    const action = item.group === "Programas en línea"
      ? "Simulando instalación del programa"
      : item.destination
      ? `Preparando copia ficticia en ${item.destination}`
      : item.kind.includes("Certificado")
        ? "Validando certificado de ejemplo"
        : item.kind.includes("Instalador")
          ? "Preparando instalador local de ejemplo"
          : "Procesando elemento de ejemplo";

    onProgress({
      index,
      count: plan.length,
      percent,
      item,
      action,
      message: `[${String(index + 1).padStart(2, "0")}/${String(plan.length).padStart(2, "0")}] ${action}: ${item.name}`
    });

    // Esta pausa hace perceptible cada paso en pantalla sin depender del
    // reloj real, de una conexión ni de la velocidad de otros equipos.
    await waitForStepOrAbort(signal);
    // Si se cancela durante la espera, devuelvo los resultados acumulados
    // antes de guardar el elemento que todavía se estaba procesando.
    if (signal.aborted) return { cancelled: true, outcomes };

    // El fallo se asocia a un ID de ejemplo y no a azar ni a temporizadores:
    // así, al elegir el escenario con incidencias, siempre falla el mismo
    // programa y el visitante puede repetir y explicar el resultado.
    const shouldFailThisItem = item.id === options.failureItemId;
    outcomes.push(shouldFailThisItem
      ? { item, status: "Fallido", detail: "Fallo recuperable simulado; el resto de elementos conserva su resultado." }
      : { item, status: "Completado", detail: "Resultado ficticio; no se realizó ninguna acción." });
  }

  return { cancelled: false, outcomes };
}

return { createSimulationPlan, runSimulation };
})();

const JANUS_UI = (() => {
const { OPERATION_CATALOG, OPERATION_DETAILS, USB_DESTINATIONS } = JANUS_CATALOG;
const { createSimulationPlan, runSimulation } = JANUS_SIMULATION;
/*
 * La interfaz recoge controles, convierte las casillas marcadas en una lista
 * de elementos y entrega esa lista al motor. El motor notifica cada avance;
 * aquí traducimos cada aviso en progreso, paso actual y texto de registro.
 */
(() => {
  // El cierre guarda las referencias al HTML y el estado de la sesión.
  // Al recargar se ejecuta otra vez desde cero, porque no se guardan las
  // selecciones ni los resultados en el almacenamiento del navegador.
  const shell = document.querySelector("#app-shell");
  const choices = [...document.querySelectorAll("[data-operation]")];
  const menuButton = document.querySelector("#open-operations");
  const operationsPanel = document.querySelector("#operations-panel");
  let drawerTrigger = null;
  const selectedTitle = document.querySelector("#selected-operation-title");
  const operationState = document.querySelector("#operation-state");
  const steps = [...document.querySelectorAll("[data-step]")];
  let activeOperation = "full";
  let activeController = null;
  let activeScenario = "success";
  let activePlan = [];
  let activeOutcomes = [];
  let initialOutcomes = [];
  let retryOutcomes = [];
  let activeRunOperation = "";
  let activeRunScenario = "";

  // Las clases pintan el indicador y aria-current comunica la etapa.
  // Al cambiar de paso se quita el atributo del anterior: solo uno es actual.
  function setCurrentStage(stageName) {
    const stageOrder = ["configure", "run", "result"];
    const currentIndex = stageOrder.indexOf(stageName);

    steps.forEach((step, index) => {
      const isCurrent = index === currentIndex;
      const isComplete = index < currentIndex;
      step.classList.toggle("is-current", isCurrent);
      step.classList.toggle("is-complete", isComplete);
      if (isCurrent) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
  }

  function renderSelection(operationId) {
    const catalog = OPERATION_CATALOG[operationId];
    // La etiqueta envuelve la casilla para poder pulsar también el nombre.
    // Cada casilla guarda el ID del catálogo. Si el catálogo indica false
    // como valor inicial, ?? lo respeta; solo sin valor se usa index < 3.
    const renderChoice = (item, index) => `
      <label class="config-choice">
        <input class="simulation-item" type="checkbox" value="${item.id}" ${item.selectedByDefault ?? index < 3 ? "checked" : ""}>
        <span><strong>${item.name}</strong>${item.kind.includes("·") && operationId === "local" ? `<small>${item.kind.split("·").at(-1).trim()}</small>` : ""}</span>
      </label>`;

    if (operationId !== "full") return catalog.map(renderChoice).join("");

    // Los grupos ayudan a distinguir el origen de cada elemento en una única
    // selección combinada; el plan conserva el orden definido por el catálogo.
    const groups = catalog.reduce((groupedItems, item) => {
      (groupedItems[item.group] ??= []).push(item);
      return groupedItems;
    }, {});

    return Object.entries(groups).map(([groupName, items]) => `
      <div class="config-choice-group">
        <h3>${groupName}</h3>
        ${items.map((item, index) => renderChoice(item, index)).join("")}
      </div>`).join("");
  }

  function renderConfiguration(operationId) {
    if (activeController) return;
    activeOperation = operationId;
    setCurrentStage("configure");

    const details = OPERATION_DETAILS[operationId];
    const selectionContent = operationId === "update"
      ? `<p class="config-inline-note">No hace falta elegir programas.</p>`
      : `<div class="config-choices">${renderSelection(operationId)}</div>${operationId === "usb" ? `
          <label class="config-field" for="usb-destination">Destino USB ficticio <select id="usb-destination" required>
            <option value="">Selecciona un destino</option>
            ${USB_DESTINATIONS.map((destination) => `<option value="${destination.label}">${destination.label}</option>`).join("")}
      </select></label><p class="config-inline-note">No se descargan ni escriben archivos.</p>` : operationId === "full" ? `
          <fieldset class="scenario-field mt-3">
            <legend>Escenario de instalación</legend>
            <label class="scenario-choice"><input type="radio" name="full-scenario" value="success" ${activeScenario === "success" ? "checked" : ""}><span><strong>Sin incidencias</strong><small>Todos los elementos seleccionados se completan.</small></span></label>
            <label class="scenario-choice"><input type="radio" name="full-scenario" value="recoverable-failure" ${activeScenario === "recoverable-failure" ? "checked" : ""}><span><strong>Con un fallo recuperable</strong><small>Google Chrome mostrará un fallo de ejemplo que podrás reintentar.</small></span></label>
          </fieldset>
          <div class="config-inline-note mt-2" id="scenario-hint">Todos los nombres y resultados son de muestra.</div>` : ""}`;

    operationState.innerHTML = `
      <h3 class="config-title">${operationId === "full" ? "Programas, instaladores y certificados" : operationId === "online" ? "Catálogo de aplicaciones" : operationId === "local" ? "Instaladores y certificados" : operationId === "usb" ? "Paquetes para descargar" : "Actualización global"}</h3>
      <p class="config-help">${details.description}</p>
      <section class="config-content">${selectionContent}</section>
      <div class="config-footer"><span id="selection-summary" aria-live="polite">${operationId === "update" ? "Actualización general." : "Revisa la selección antes de iniciar."}</span>
        <button class="btn btn-primary" id="start-simulation" type="button"><i class="bi bi-play-fill" aria-hidden="true"></i> ${operationId === "full" ? "Iniciar instalación simulada" : "Iniciar simulación"}</button>
      </div>`;

    // innerHTML sustituye los controles anteriores. Busco los nuevos dentro
    // del panel y les conecto sus eventos para que contador y botón consulten
    // las mismas casillas, incluso después de cambiar de operación.
    const startButton = operationState.querySelector("#start-simulation");
    const destinationSelect = operationState.querySelector("#usb-destination");
    const scenarioInputs = [...operationState.querySelectorAll('input[name="full-scenario"]')];
    const itemInputs = [...operationState.querySelectorAll(".simulation-item")];
    const summary = operationState.querySelector("#selection-summary");
    const updateConfiguration = () => {
      const failureSample = itemInputs.find((input) => input.value === "chrome");
      const needsFailureSample = operationId === "full" && activeScenario === "recoverable-failure";
      if (failureSample) {
        // El selector de fallo garantiza que Chrome esté en el lote. Se deja
        // bloqueada su casilla solo mientras ese escenario está seleccionado.
        if (needsFailureSample) failureSample.checked = true;
        failureSample.disabled = needsFailureSample;
      }

      const selectedCount = itemInputs.filter((input) => input.checked).length;
      const hasUsbDestination = operationId !== "usb" || Boolean(destinationSelect.value);
      // La actualización global no presenta casillas: su alcance es general,
      // así que solo las operaciones con catálogo exigen marcar elementos.
      const needsProgramSelection = operationId !== "update";
      startButton.disabled = (needsProgramSelection && selectedCount === 0) || !hasUsbDestination;
      if (operationId !== "update") summary.textContent = `${selectedCount} de ${itemInputs.length} seleccionados`;
    };

    itemInputs.forEach((input) => input.addEventListener("change", updateConfiguration));
    destinationSelect?.addEventListener("change", updateConfiguration);
    scenarioInputs.forEach((input) => input.addEventListener("change", () => {
      activeScenario = input.value;
      if (activeScenario === "recoverable-failure") {
        // Chrome es el caso de ejemplo fijo del escenario. Si alguien lo
        // había desmarcado, se vuelve a incluir para que la promesa del
        // selector siempre se cumpla y la lista coincida con lo ejecutado.
        const sampleFailure = itemInputs.find((itemInput) => itemInput.value === "chrome");
        if (sampleFailure) sampleFailure.checked = true;
      }
      const hint = operationState.querySelector("#scenario-hint");
      hint.textContent = activeScenario === "recoverable-failure"
        ? "Google Chrome se incluirá para mostrar el fallo de ejemplo."
        : "Todos los nombres y resultados son de muestra.";
      updateConfiguration();
    }));
    updateConfiguration();
    startButton.addEventListener("click", startSimulation);
  }

  function renderRunScreen() {
    setCurrentStage("run");
    operationState.innerHTML = `
      <h3 class="config-title" id="run-heading" tabindex="-1">Simulación en curso</h3>
      <p class="config-help">El avance se calcula localmente y cada línea describe un paso ficticio.</p>
      <div class="run-layout">
        <section class="run-progress-card" aria-label="Progreso de la simulación">
          <div class="run-progress-heading"><strong id="run-current-step">Preparando simulación</strong><span id="run-percent">0%</span></div>
          <div class="progress run-progress" role="progressbar" aria-label="Progreso general" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="progress-bar" style="width: 0%"></div></div>
          <p id="run-item-name" class="run-item-name mb-0">Esperando el primer paso…</p>
        </section>
        <section class="simulation-log-card" aria-label="Registro de simulación">
          <div class="simulation-log-heading"><i class="bi bi-terminal me-2" aria-hidden="true"></i>Registro de actividad</div>
          <ol id="simulation-log" class="simulation-log" aria-live="polite" aria-relevant="additions"></ol>
        </section>
      </div>`;
    const cancelButton = document.createElement("button");
    cancelButton.className = "btn btn-outline-danger mt-3";
    cancelButton.id = "cancel-simulation";
    cancelButton.type = "button";
    cancelButton.setAttribute("aria-label", "Cancelar simulación en curso");
    cancelButton.innerHTML = '<i class="bi bi-x-circle me-1" aria-hidden="true"></i>Cancelar simulación';
    cancelButton.addEventListener("click", cancelSimulation);
    operationState.append(cancelButton);
    operationState.querySelector("#run-heading").focus();
  }

  function setRunNavigationLocked(isLocked) {
    // Durante una ejecución, cambiar de operación rompería la relación entre
    // el registro visible y el plan que aún está avanzando.
    menuButton.disabled = isLocked;
    menuButton.setAttribute("aria-disabled", String(isLocked));
    choices.forEach((choice) => { choice.disabled = isLocked; });
  }

  function cancelSimulation() {
    if (!activeController || activeController.signal.aborted) return;
    activeController.abort();
  }

  function appendLog(message) {
    const entry = document.createElement("li");
    entry.textContent = message;
    operationState.querySelector("#simulation-log").append(entry);
  }

  // Cada aviso del motor aporta un solo porcentaje. El texto y el ancho
  // muestran ese valor y aria-valuenow lo comunica a las ayudas técnicas.
  function updateExecutionProgress({ index, count, percent, item, action, message }) {
    const progress = operationState.querySelector(".progress");
    const currentLabel = `Paso ${index + 1} de ${count}: ${action}`;
    operationState.querySelector("#run-current-step").textContent = currentLabel;
    operationState.querySelector("#run-percent").textContent = `${percent}%`;
    operationState.querySelector("#run-item-name").textContent = item.name;
    progress.setAttribute("aria-valuenow", String(percent));
    progress.querySelector(".progress-bar").style.width = `${percent}%`;
    appendLog(message);
  }

  // AbortController conecta el botón Cancelar con la espera del simulador.
  // Mientras existe un controlador, el flujo está ocupado. Al terminar o
  // cancelar, se libera para que se pueda volver a elegir una operación.
  async function executePlan(plan, options, openingMessage) {
    activeController = new AbortController();
    setRunNavigationLocked(true);
    renderRunScreen();
    appendLog(openingMessage);

    const result = await runSimulation(plan, updateExecutionProgress, activeController.signal, options);
    activeController = null;
    setRunNavigationLocked(false);
    return result;
  }

  async function startSimulation() {
    if (activeController) return;

    const selectedItems = [...operationState.querySelectorAll(".simulation-item:checked")].map((input) => {
      // Solo viajan al plan las casillas activas: cambiar la selección antes
      // de iniciar modifica de verdad qué resultados aparecerán al terminar.
      const item = OPERATION_CATALOG[activeOperation].find((catalogItem) => catalogItem.id === input.value);
      return item;
    });
    const destination = operationState.querySelector("#usb-destination")?.value ?? "";
    activePlan = createSimulationPlan(activeOperation, selectedItems, destination);
    activeOutcomes = [];
    initialOutcomes = [];
    retryOutcomes = [];
    activeRunOperation = activeOperation;
    activeRunScenario = activeOperation === "full" ? activeScenario : "";
    const failureItemId = activeOperation === "full" && activeScenario === "recoverable-failure"
      ? "chrome"
      : "";
    const result = await executePlan(activePlan, { failureItemId }, "Iniciando recorrido local de demostración.");
    initialOutcomes = result.outcomes;
    activeOutcomes = result.outcomes;
    if (result.cancelled) renderCancelledResult(activeOutcomes);
    else renderResult(activeOutcomes);
  }

  async function retryFailedItem() {
    if (activeController) return;

    const failedIds = new Set(activeOutcomes.filter((outcome) => outcome.status === "Fallido").map(({ item }) => item.id));
    const failedItems = activePlan.filter((item) => failedIds.has(item.id));
    if (failedItems.length === 0) return;

    // El filtro por ID mantiene intactos los elementos completados y limita
    // el segundo recorrido al elemento que falló en la primera simulación.
    const retryResult = await executePlan(failedItems, {}, "Reintentando únicamente el elemento fallido.");
    if (retryResult.cancelled) {
      // Si se cancela el reintento, sus pasos completados sustituyen el estado
      // anterior de esos mismos IDs; los demás resultados quedan intactos.
      const partialRetries = new Map(retryResult.outcomes.map((outcome) => [outcome.item.id, outcome]));
      activeOutcomes = activeOutcomes.map((outcome) => partialRetries.get(outcome.item.id) ?? outcome);
      renderCancelledResult(activeOutcomes);
      return;
    }
    retryOutcomes = [...retryOutcomes, ...retryResult.outcomes];
    const retriedOutcomes = new Map(retryResult.outcomes.map((outcome) => [outcome.item.id, outcome]));
    activeOutcomes = activeOutcomes.map((outcome) => retriedOutcomes.get(outcome.item.id) ?? outcome);
    renderResult(activeOutcomes);
  }

  function downloadReport() {
    const reportOperation = OPERATION_DETAILS[activeRunOperation]?.title ?? activeRunOperation;
    const reportScenario = activeRunOperation === "full"
      ? activeRunScenario === "recoverable-failure" ? "Con un fallo recuperable" : "Sin incidencias"
      : "No aplica: operación independiente";
    const retryHistory = retryOutcomes.length > 0
      ? [
          "",
          "Historial de reintento:",
          ...initialOutcomes.filter((outcome) => outcome.status === "Fallido")
            .map(({ item }) => `Fallo original · ${item.name}`),
          ...retryOutcomes.map(({ item, status, detail }) => `Reintento · ${status} · ${item.name} — ${detail}`)
        ]
      : [];
    const reportLines = [
      "JANUS Web · Informe de simulación ficticia",
      `Operación: ${reportOperation}`,
      `Escenario: ${reportScenario}`,
      "",
      ...activeOutcomes.map(({ item, status, detail }) => `${status} · ${item.name} — ${detail}`),
      ...retryHistory,
      "",
      "Informe generado localmente. No se instaló ni modificó ningún archivo."
    ];
    // Blob convierte las líneas del informe en un archivo en memoria.
    // El enlace usa una URL temporal y download propone el nombre del .txt.
    // Espero a que el navegador tome el archivo antes de liberar la URL.
    const reportFile = new Blob([reportLines.join("\r\n")], { type: "text/plain;charset=utf-8" });
    const reportUrl = URL.createObjectURL(reportFile);
    const downloadLink = document.createElement("a");
    downloadLink.href = reportUrl;
    downloadLink.download = "informe-simulacion-janus.txt";
    downloadLink.click();
    window.setTimeout(() => URL.revokeObjectURL(reportUrl), 1000);
  }

  function renderResult(outcomes) {
    const hasFailure = outcomes.some((outcome) => outcome.status === "Fallido");
    setCurrentStage("result");
    const rows = outcomes.map(({ item, status, detail }) => `
      <li class="result-item ${status === "Fallido" ? "is-failed" : ""}"><span class="result-status"><i class="bi ${status === "Fallido" ? "bi-exclamation-triangle-fill" : "bi-check-circle-fill"}" aria-hidden="true"></i>${status}</span>
        <span class="result-item-name">${item.name}</span><small>${detail}${item.destination ? ` Destino: ${item.destination}.` : ""}</small></li>`).join("");
    operationState.innerHTML = `
      <div class="result-heading"><span class="result-success-icon ${hasFailure ? "has-failure" : ""}"><i class="bi ${hasFailure ? "bi-exclamation-lg" : "bi-check-lg"}" aria-hidden="true"></i></span>
        <div><h3 class="config-title" id="result-heading" tabindex="-1">${hasFailure ? "Resultado parcial" : "Simulación completada"}</h3>
          <p class="config-help mb-0">${outcomes.length} elemento${outcomes.length === 1 ? "" : "s"} procesado${outcomes.length === 1 ? "" : "s"} en este recorrido ficticio.</p></div>
      </div>
      ${hasFailure ? `<p class="result-warning" role="status">Google Chrome ha fallado en esta simulación de ejemplo. Puedes descargar el informe y reintentar solo este elemento.</p>` : ""}
      <ul class="result-list list-unstyled">${rows}</ul>
      <div class="config-footer result-footer"><span>Este informe contiene datos ficticios; no se modificó ningún archivo.</span>
        <div class="result-actions">
          ${hasFailure ? `<button class="btn btn-outline-primary" id="retry-failed-item" type="button"><i class="bi bi-arrow-repeat" aria-hidden="true"></i> Reintentar elemento fallido</button>` : ""}
          <button class="btn btn-outline-primary" id="download-report" type="button"><i class="bi bi-download" aria-hidden="true"></i> Descargar informe (.txt)</button>
          <button class="btn btn-primary" id="new-simulation" type="button"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Nueva simulación</button>
        </div>
      </div>`;
    operationState.querySelector("#result-heading").focus();
    operationState.querySelector("#download-report").addEventListener("click", downloadReport);
    operationState.querySelector("#retry-failed-item")?.addEventListener("click", retryFailedItem);
    operationState.querySelector("#new-simulation").addEventListener("click", () => {
      resetSimulation();
      renderConfiguration(activeOperation);
      operationState.querySelector("#start-simulation")?.focus();
    });
  }

  function renderCancelledResult(outcomes) {
    // El panel se reconstruye para anunciar el estado final, así que primero
    // copiamos el registro vivo y añadimos una última línea en su orden real.
    // De ese modo cancelar no borra lo que la persona acaba de observar.
    const visibleLog = operationState.querySelector("#simulation-log");
    if (visibleLog) appendLog("Simulación cancelada por el usuario.");
    const retainedLog = [...(operationState.querySelectorAll("#simulation-log li"))]
      .map((entry) => entry.textContent);
    setCurrentStage("result");
    const completedRows = outcomes.map(({ item, status, detail }) => `
      <li class="result-item ${status === "Fallido" ? "is-failed" : ""}"><span class="result-status"><i class="bi ${status === "Fallido" ? "bi-exclamation-triangle-fill" : "bi-check-circle-fill"}" aria-hidden="true"></i>${status}</span>
        <span class="result-item-name">${item.name}</span><small>${detail}${item.destination ? ` Destino: ${item.destination}.` : ""}</small></li>`).join("");
    operationState.innerHTML = `
      <div class="result-heading">
        <span class="result-success-icon has-failure"><i class="bi bi-x-lg" aria-hidden="true"></i></span>
        <div>
          <h3 class="config-title" id="cancelled-heading" role="status" aria-live="polite" tabindex="-1">Cancelada</h3>
          <p class="config-help mb-0">Se detuvo el avance. El registro y los resultados completados se conservan.</p></div>
      </div>
      ${outcomes.length ? `<h4 class="h6 mt-4">Resultados registrados antes de cancelar</h4><ul class="result-list list-unstyled">${completedRows}</ul>` : ""}
      <section class="simulation-log-card mt-3" aria-label="Registro conservado de la simulación">
        <h4 class="simulation-log-heading"><i class="bi bi-terminal me-2" aria-hidden="true"></i>Registro de actividad</h4>
        <ol class="simulation-log" id="cancelled-log"></ol>
      </section>
      <p class="config-hint" role="status">No se añadirán más pasos al registro de esta ejecución.</p>
      <div class="config-footer result-footer"><span>La cancelación solo afecta a esta simulación ficticia.</span>
        <button class="btn btn-primary" id="new-simulation" type="button"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Nueva simulación</button>
      </div>`;
    const retainedLogList = operationState.querySelector("#cancelled-log");
    retainedLog.forEach((line) => {
      const entry = document.createElement("li");
      entry.textContent = line;
      retainedLogList.append(entry);
    });
    operationState.querySelector("#new-simulation").addEventListener("click", () => {
      resetSimulation();
      renderConfiguration(activeOperation);
      operationState.querySelector("#start-simulation")?.focus();
    });
    operationState.querySelector("#cancelled-heading").focus();
  }

  function resetSimulation() {
    // Un ciclo nuevo no reutiliza selecciones, fallo simulado ni resultados de
    // la sesión anterior; la configuración vuelve a sus valores por defecto.
    activeController?.abort();
    activeController = null;
    activePlan = [];
    activeOutcomes = [];
    initialOutcomes = [];
    retryOutcomes = [];
    activeRunOperation = "";
    activeRunScenario = "";
    activeScenario = "success";
    setRunNavigationLocked(false);
  }

  function showOperation(choice) {
    if (activeController) return;
    const operationId = choice.dataset.operation;
    const details = OPERATION_DETAILS[operationId];
    selectedTitle.textContent = details?.title ?? "Instalación completa";
    renderConfiguration(operationId);
    choices.forEach((item) => item.setAttribute("aria-pressed", String(item === choice)));
    closeOperationsMenu(false);
    selectedTitle.focus();
  }

  // Escape devuelve el foco al botón. Si se eligió una operación, se cierra
  // con false y el foco va a su título. inert se aplica al panel cerrado
  // solo en móvil, porque en escritorio ese mismo panel sigue disponible.
  function closeOperationsMenu(restoreFocus = true) {
    shell.classList.remove("is-menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    operationsPanel.inert = mobileViewport.matches;
    if (restoreFocus) menuButton.focus();
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (!isOpen) drawerTrigger = menuButton;
    shell.classList.toggle("is-menu-open", !isOpen);
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    operationsPanel.inert = isOpen;
    if (!isOpen) choices[0]?.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      event.preventDefault();
      closeOperationsMenu();
    }
    // Dejo que Tab avance entre botones. Solo intervengo en los extremos
    // del panel abierto para enlazar el último y el primero en ambos sentidos.
    if (event.key !== "Tab" || menuButton.getAttribute("aria-expanded") !== "true") return;
    const focusableItems = [...operationsPanel.querySelectorAll("button:not(:disabled)")];
    const firstItem = focusableItems[0];
    const lastItem = focusableItems.at(-1);
    if (event.shiftKey && document.activeElement === firstItem) {
      event.preventDefault();
      lastItem?.focus();
    } else if (!event.shiftKey && document.activeElement === lastItem) {
      event.preventDefault();
      firstItem?.focus();
    }
  });
  choices.forEach((choice) => choice.addEventListener("click", () => showOperation(choice)));

  // matchMedia comparte el límite del CSS. Al cruzarlo durante un giro
  // de pantalla o un cambio de tamaño, se restablece el panel para que
  // el estado de teclado coincida con la nueva distribución.
  const mobileViewport = window.matchMedia("(max-width: 767.98px)");
  const updateMenuMode = () => {
    const isMobile = mobileViewport.matches;
    operationsPanel.inert = isMobile;
    menuButton.setAttribute("aria-expanded", "false");
    shell.classList.remove("is-menu-open");
  };
  mobileViewport.addEventListener("change", updateMenuMode);
  updateMenuMode();
  renderConfiguration("full");
})();

return {  };
})();
