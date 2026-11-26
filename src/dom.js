import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";

export function render() {
    // Sobra el #
  const lista = document.getElementById("lista");
  const resumen = document.querySelector("resumen");

  // lista.replaceChildren() tiene que ir fuera del bucle
  lista.replaceChildren();   
  for (const tarea of estado.tareas) {
    const li = document.createElement("li");
    li.textContent = tarea.texto;
    // tiene que ser un comparador estricto "===" no solo un signo "="
    if (tarea.completada === true) {
      li.classList.add("completada");
    }
    lista.append(li);
  }

  // contarPendientes no llama a la función 
  resumen.textContent = `Tienes ${contarPendientes(estado.tareas)} tareas pendientes`;
}