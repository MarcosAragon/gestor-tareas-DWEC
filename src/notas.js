export const alumnos = [
  { nombre: "Ana", nota: 7.5 },
  { nombre: "Luis", nota: 4.2 },
  { nombre: "Marta", nota: 9 },
  { nombre: "Pablo", nota: 5 },
  { nombre: "Sara", nota: 3.8 },
];

export function calcularMedia(alumnos) {
  const suma = alumnos.reduce((acc, a) => acc + a.nota, 0);
  return suma / alumnos.length;
}

export function contarAprobados(alumnos) {
  return alumnos.filter((a) => a.nota >= 5).length;
}