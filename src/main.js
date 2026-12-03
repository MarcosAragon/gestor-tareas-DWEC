import "./style.css";
import { estado } from "./estado.js";
import {
  agregarTarea,
  toggleTarea,
  borrarTarea,
  borrarCompletadas,
  obtenerEtiquetas,
  validarNuevaTarea,
} from "./tareas.js";
import {
  guardarTareas,
  guardarTema,
  cargarTema,
  guardarPreferencias,
} from "./storage.js";
import { render } from "./dom.js";


function actualizarTareas(nuevasTareas) {
  estado.tareas = nuevasTareas;

  
  if (
    estado.filtroEtiqueta !== "todas" &&
    !obtenerEtiquetas(estado.tareas).includes(estado.filtroEtiqueta)
  ) {
    estado.filtroEtiqueta = "todas";
  }

  guardarTareas(estado.tareas);
  render();
}

function guardarPrefs() {
  guardarPreferencias({
    filtro: estado.filtro,
    pendientesPrimero: estado.pendientesPrimero,
  });
}


const btnTema = document.querySelector("#btn-tema");

function aplicarTema(esOscuro) {
  document.body.classList.toggle("oscuro", esOscuro);
  btnTema.textContent = esOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

function cambiarTema() {
  const esOscuro = !document.body.classList.contains("oscuro");
  aplicarTema(esOscuro);
  guardarTema(esOscuro);
}

btnTema.addEventListener("click", cambiarTema);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    aplicarTema(false);
    guardarTema(false);
  }
});


const form = document.querySelector("#form-tarea");
const inputTarea = document.querySelector("#input-tarea");
const inputEtiqueta = document.querySelector("#input-etiqueta");
const errorTarea = document.querySelector("#error-tarea");
const errorEtiqueta = document.querySelector("#error-etiqueta");

function mostrarError(input, parrafoError, mensaje) {
  parrafoError.textContent = mensaje;
  input.classList.toggle("invalido", Boolean(mensaje));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const resultado = validarNuevaTarea(
    inputTarea.value,
    inputEtiqueta.value,
    estado.tareas
  );

  mostrarError(inputTarea, errorTarea, resultado.errores.texto);
  mostrarError(inputEtiqueta, errorEtiqueta, resultado.errores.etiqueta);

  if (!resultado.esValido) {
    if (resultado.errores.texto) {
      inputTarea.focus();
    } else {
      inputEtiqueta.focus();
    }
    return;
  }

  const { texto, etiqueta } = resultado.datos;
  actualizarTareas(agregarTarea(estado.tareas, texto, etiqueta));

  inputTarea.value = "";
  inputEtiqueta.value = "";
  inputTarea.focus();
});


inputTarea.addEventListener("input", () => {
  mostrarError(inputTarea, errorTarea, "");
});
inputEtiqueta.addEventListener("input", () => {
  mostrarError(inputEtiqueta, errorEtiqueta, "");
});


const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const id = Number(boton.closest("li").dataset.id); // dataset siempre es string

  if (boton.dataset.accion === "toggle") {
    actualizarTareas(toggleTarea(estado.tareas, id));
  } else if (boton.dataset.accion === "borrar") {
    actualizarTareas(borrarTarea(estado.tareas, id));
  }
});


document.querySelector("#btn-limpiar").addEventListener("click", () => {
  actualizarTareas(borrarCompletadas(estado.tareas));
});

document.querySelector("#btn-vaciar").addEventListener("click", () => {
  if (confirm("¿Seguro que quieres borrar todas las tareas?")) {
    actualizarTareas([]);
  }
});

const inputBusqueda = document.querySelector("#busqueda");
const selectFiltro = document.querySelector("#filtro-estado");
const selectEtiqueta = document.querySelector("#filtro-etiqueta");
const chkPendientesPrimero = document.querySelector("#chk-pendientes-primero");
const btnResetFiltros = document.querySelector("#btn-reset-filtros");

inputBusqueda.addEventListener("input", (e) => {
  estado.busqueda = e.target.value;
  render();
});

selectFiltro.addEventListener("change", (e) => {
  estado.filtro = e.target.value;
  guardarPrefs();
  render();
});

selectEtiqueta.addEventListener("change", (e) => {
  estado.filtroEtiqueta = e.target.value;
  render();
});

chkPendientesPrimero.addEventListener("change", (e) => {
  estado.pendientesPrimero = e.target.checked;
  guardarPrefs();
  render();
});

btnResetFiltros.addEventListener("click", () => {
  estado.busqueda = "";
  estado.filtro = "todas";
  estado.pendientesPrimero = false;
  estado.filtroEtiqueta = "todas";

  inputBusqueda.value = "";
  selectFiltro.value = "todas";
  chkPendientesPrimero.checked = false;

  guardarPrefs();
  render(); 
});


aplicarTema(cargarTema());
selectFiltro.value = estado.filtro;
chkPendientesPrimero.checked = estado.pendientesPrimero;

render();