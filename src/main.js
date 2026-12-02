import "./style.css";
import { estado } from "./estado.js";
import { agregarTarea, borrarCompletadas } from "./tareas.js";
import { render } from "./dom.js";

const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

//  Reto 1
const btnTema = document.querySelector("#btn-tema");

function cambiarTema() {
  document.body.classList.toggle("oscuro");
  const oscuro = document.body.classList.contains("oscuro");
  btnTema.textContent = oscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

btnTema.addEventListener("click", cambiarTema); // sin paréntesis

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.body.classList.remove("oscuro"); // remove: nunca lo activa
    btnTema.textContent = "🌙 Modo oscuro";
  }
});

//  Reto 2
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = input.value.trim();

  if (!texto) {
    errorForm.textContent = "Escribe una tarea antes de añadir.";
    input.focus();
    return;
  }

  const duplicada = estado.tareas.some(
    (t) => t.texto.trim().toLowerCase() === texto.toLowerCase()
  );
  if (duplicada) {
    errorForm.textContent = "Esa tarea ya está en la lista.";
    input.focus();
    return;
  }

  errorForm.textContent = "";
  estado.tareas = agregarTarea(estado.tareas, texto);
  input.value = "";
  input.focus();
  render();
});


  //  Reto 3
const btnLimpiar = document.querySelector("#btn-limpiar");

btnLimpiar.addEventListener("click", () => {
  estado.tareas = borrarCompletadas(estado.tareas);
  render();
});

render();