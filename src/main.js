import "./style.css";
import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";
import { render } from "./dom.js";
import { renderNotas } from "./dom-notas.js";
renderNotas();


console.table(estado.tareas);

// Mini-reto 1
const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

const pendientes = contarPendientes(estado.tareas);
document.querySelector("#resumen").textContent = `Tienes ${pendientes} tareas pendientes`;

// Mini-reto 2
const ul = document.querySelector("#lista");
["Demo uno", "Demo dos", "Demo tres"].forEach((texto) => {
  const li = document.createElement("li");
  li.className = "demo";
  li.textContent = texto;
  ul.append(li);
});

const demos = document.querySelectorAll(".demo");
demos.forEach((el) => {
  el.textContent = "- " + el.textContent;
});



// Mini-reto 2b

// Lleva # en ("lista").
const listaPorId = document.getElementById("lista");

// getElementsByClassName: sin punto
const coleccion = listaPorId.getElementsByClassName("demo");

// (una HTMLCollection no es un array y no tiene forEach)
Array.from(coleccion).forEach((el) => {
  el.textContent = el.textContent.replace("- ", "✓ ");
});

const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

render();


/*
A: 0 0
B: 1 0
C: Gestor 1
D: null
*/