

const mesTexto = "2";
const anioTexto = "2024";

const mes = Number(mesTexto);
const anio = Number(anioTexto);

let error = null;

if (mesTexto.trim() === "" || Number.isNaN(mes)) {
  error = "el mes debe ser un número";
} else if (!Number.isInteger(mes) || mes < 1 || mes > 12) {
  error = "el mes debe estar entre 1 y 12";
} else if (anioTexto.trim() === "" || Number.isNaN(anio)) {
  error = "el año debe ser un número";
} else if (!Number.isInteger(anio) || anio < 1) {
  error = "el año debe ser un entero positivo";
}

