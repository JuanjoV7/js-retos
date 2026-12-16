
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

let dias = 0;

if (error === null) {
  const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;

  switch (mes) {
    case 1:
      dias = 31;
      break;
    case 3: dias = 31;
      break;
    case 5: dias = 31;
      break;
    case 7: dias = 31;
      break;
    case 8: dias = 31;
      break;
    case 10: dias = 31;
      break;
    case 12: dias = 31;
      break;
    case 4: dias = 30;
      break;
    case 6: dias = 30;
      break;
    case 9: dias = 30;
      break;
    case 11:
      dias = 30;
      break;
    case 2:
      dias = esBisiesto ? 29 : 28;
      break;
    default:
      error = "el mes debe estar entre 1 y 12";
      break;
  }
}
