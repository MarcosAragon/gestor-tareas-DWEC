const CLAVE_TAREAS = "gestor_tareas_v1";
const CLAVE_TEMA = "gestor_tema_v1";
const CLAVE_PREFERENCIAS = "gestor_preferencias_v1";

const FILTROS_VALIDOS = ["todas", "pendientes", "completadas"];

export function cargarTareas(tareasPorDefecto) {
  const guardado = localStorage.getItem(CLAVE_TAREAS);

  if (guardado === null) return tareasPorDefecto;

  try {
    const datos = JSON.parse(guardado);
    return Array.isArray(datos) ? datos : tareasPorDefecto;
  } catch {
    return tareasPorDefecto;
  }
}

export function guardarTareas(tareas) {
  localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas));
}


export function cargarTema() {
  return localStorage.getItem(CLAVE_TEMA) === "oscuro";
}

export function guardarTema(esOscuro) {
  localStorage.setItem(CLAVE_TEMA, esOscuro ? "oscuro" : "claro");
}


export function cargarPreferencias() {
  const porDefecto = { filtro: "todas", pendientesPrimero: false };

  try {
    const guardado = localStorage.getItem(CLAVE_PREFERENCIAS);
    if (guardado === null) return porDefecto;

    const datos = JSON.parse(guardado);
    return {
      filtro: FILTROS_VALIDOS.includes(datos.filtro) ? datos.filtro : "todas",
      pendientesPrimero: datos.pendientesPrimero === true,
    };
  } catch {
    return porDefecto;
  }
}

export function guardarPreferencias(preferencias) {
  localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify(preferencias));
}