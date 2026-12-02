export function contarPendientes(tareas) {
  return tareas.filter((tarea) => !tarea.completada).length;
}

export function contarCompletadas(tareas) {
  return tareas.filter((tarea) => tarea.completada).length;
}

export function agregarTarea(tareas, texto) {
  const nuevaTarea = {
    id: Date.now(),
    texto,
    completada: false,
  };
  return [...tareas, nuevaTarea];
}

// Reto 3
export function borrarCompletadas(tareas) {
  return tareas.filter((tarea) => !tarea.completada);
}