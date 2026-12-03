import { estado } from "./estado.js";
import {
  contarPendientes,
  contarCompletadas,
  filtrarTareas,
  obtenerEtiquetas,
} from "./tareas.js";

export function render() {
  const lista = document.querySelector("#lista");
  const resumen = document.querySelector("#resumen");
  const btnLimpiar = document.querySelector("#btn-limpiar");
  const btnVaciar = document.querySelector("#btn-vaciar");
  const selectEtiqueta = document.querySelector("#filtro-etiqueta");

  // ---------- Desplegable de etiquetas ----------
  selectEtiqueta.replaceChildren();

  const optTodas = document.createElement("option");
  optTodas.value = "todas";
  optTodas.textContent = "Todas las etiquetas";
  selectEtiqueta.append(optTodas);

  for (const etiqueta of obtenerEtiquetas(estado.tareas)) {
    const opt = document.createElement("option");
    opt.value = etiqueta;
    opt.textContent = etiqueta;
    selectEtiqueta.append(opt);
  }
  // Sin esto, el desplegable volvería a "todas" en cada repintado
  selectEtiqueta.value = estado.filtroEtiqueta;

  // ---------- Lista ----------
  const visibles = filtrarTareas(estado.tareas, {
    busqueda: estado.busqueda,
    filtro: estado.filtro,
    pendientesPrimero: estado.pendientesPrimero,
    filtroEtiqueta: estado.filtroEtiqueta,
  });

  lista.replaceChildren();

  if (visibles.length === 0) {
    const vacio = document.createElement("li");
    vacio.className = "vacio";
    vacio.textContent =
      estado.tareas.length === 0
        ? "No hay tareas todavía."
        : "Ninguna tarea coincide con los filtros.";
    lista.append(vacio);
  }

  for (const tarea of visibles) {
    const li = document.createElement("li");
    li.dataset.id = String(tarea.id);
    if (tarea.completada) li.classList.add("completada");

    const spanTexto = document.createElement("span");
    spanTexto.className = "texto";
    spanTexto.textContent = tarea.texto;

    const spanEtiqueta = document.createElement("span");
    spanEtiqueta.className = "etiqueta";
    spanEtiqueta.textContent = tarea.etiqueta;

    const btnToggle = document.createElement("button");
    btnToggle.type = "button";
    btnToggle.textContent = tarea.completada ? "Desmarcar" : "Completar";
    btnToggle.dataset.accion = "toggle";

    const btnBorrar = document.createElement("button");
    btnBorrar.type = "button";
    btnBorrar.textContent = "✕";
    btnBorrar.dataset.accion = "borrar";

    li.append(spanTexto, spanEtiqueta, btnToggle, btnBorrar);
    lista.append(li);
  }

  // ---------- Resumen y botones ----------
  const completadas = contarCompletadas(estado.tareas);
  const pendientes = contarPendientes(estado.tareas);
  resumen.textContent = `${completadas} completadas · ${pendientes} pendientes · Mostrando ${visibles.length} de ${estado.tareas.length}`;

  btnLimpiar.disabled = completadas === 0;
  btnVaciar.disabled = estado.tareas.length === 0;
}