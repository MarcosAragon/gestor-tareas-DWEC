const REGEX_ETIQUETA = /^[a-z0-9áéíóúñ-]{2,15}$/;

export function contarPendientes(tareas) {
  return tareas.filter((t) => !t.completada).length;
}

export function contarCompletadas(tareas) {
  return tareas.filter((t) => t.completada).length;
}

export function agregarTarea(tareas, texto, etiqueta = "general") {
  return [...tareas, { id: Date.now(), texto, completada: false, etiqueta }];
}

export function toggleTarea(tareas, id) {
  return tareas.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t));
}

export function borrarTarea(tareas, id) {
  return tareas.filter((t) => t.id !== id);
}

export function borrarCompletadas(tareas) {
  return tareas.filter((t) => !t.completada);
}

export function filtrarTareas(tareas, opciones = {}) {
  const {
    busqueda = "",
    filtro = "todas",
    pendientesPrimero = false,
    filtroEtiqueta = "todas",
  } = opciones;
  const termino = busqueda.trim().toLowerCase();

  const filtradas = tareas.filter((tarea) => {
    if (filtro === "pendientes" && tarea.completada) return false;
    if (filtro === "completadas" && !tarea.completada) return false;
    if (filtroEtiqueta !== "todas" && tarea.etiqueta !== filtroEtiqueta) return false;
    if (termino && !tarea.texto.toLowerCase().includes(termino)) return false;
    return true;
  });

  if (!pendientesPrimero) return filtradas;

  return filtradas.toSorted((a, b) => Number(a.completada) - Number(b.completada));
}

export function obtenerEtiquetas(tareas) {
  return [...new Set(tareas.map((t) => t.etiqueta))].toSorted((a, b) =>
    a.localeCompare(b)
  );
}

export function validarNuevaTarea(texto, etiqueta, tareas) {
  const textoLimpio = texto.trim();
  const etiquetaLimpia = etiqueta.trim().toLowerCase();

  const errores = { texto: "", etiqueta: "" };

  if (textoLimpio === "") {
    errores.texto = "Escribe una tarea antes de añadir.";
  } else if (textoLimpio.length < 3) {
    errores.texto = "La tarea debe tener al menos 3 caracteres.";
  } else if (
    tareas.some((t) => t.texto.trim().toLowerCase() === textoLimpio.toLowerCase())
  ) {
    errores.texto = "Esa tarea ya está en la lista.";
  }

  if (etiquetaLimpia !== "" && !REGEX_ETIQUETA.test(etiquetaLimpia)) {
    errores.etiqueta =
      "La etiqueta debe tener de 2 a 15 caracteres: solo letras, números o guiones, sin espacios.";
  }

  return {
    esValido: errores.texto === "" && errores.etiqueta === "",
    errores,
    datos: { texto: textoLimpio, etiqueta: etiquetaLimpia || "general" },
  };
}