import { cargarTareas, cargarPreferencias } from "./storage.js";

const tareasIniciales = [
  { id: 1, texto: "Instalar Node y Vite", completada: true, etiqueta: "general" },
  { id: 2, texto: "Crear el proyecto gestor-tareas", completada: false, etiqueta: "general" },
  { id: 3, texto: "Pintar la lista con el DOM", completada: true, etiqueta: "dom" },
];

const preferencias = cargarPreferencias();

export const estado = {
  tareas: cargarTareas(tareasIniciales),
  filtro: preferencias.filtro,
  busqueda: "",
  pendientesPrimero: preferencias.pendientesPrimero,
  filtroEtiqueta: "todas",
};