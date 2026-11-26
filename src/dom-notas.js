import { alumnos, calcularMedia, contarAprobados } from "./notas.js";

export function renderNotas() {
    const tabla = document.querySelector("#tabla-notas");
    tabla.replaceChildren();

    const thead = document.createElement("thead");
    const filaCab = document.createElement("tr");
 
    for (const titulo of ["Alumno", "Nota"]) {
 
        const th = document.createElement("th");
 
        th.textContent = titulo;
        filaCab.append(th);
    }
    thead.append(filaCab);

    const tbody = document.createElement("tbody");
    
    for (const alumno of ordenados) {
        const tr = document.createElement("tr");
        tr.classList.add(alumno.nota >= 5 ? "aprobado" : "suspenso");
    
        const tdNombre = document.createElement("td");
        tdNombre.textContent = alumno.nombre;
    
        const tdNota = document.createElement("td");
        tdNota.textContent = alumno.nota;
    
        tr.append(tdNombre, tdNota);
        tbody.append(tr);
    }

    tabla.append(thead, tbody);
    
}