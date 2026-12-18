function obtenerDiasDelMes(mesTexto, anioTexto) {
  const mes = Number(mesTexto);
  const anio = Number(anioTexto);

  let error = null;

  if (mesTexto === null || mesTexto === undefined || String(mesTexto).trim() === "" || Number.isNaN(mes)) {
    error = "el mes debe ser un número";
  } else if (!Number.isInteger(mes) || mes < 1 || mes > 12) {
    error = "el mes debe estar entre 1 y 12";
  } else if (anioTexto === null || anioTexto === undefined || String(anioTexto).trim() === "" || Number.isNaN(anio)) {
    error = "el año debe ser un número";
  } else if (!Number.isInteger(anio) || anio < 1) {
    error = "el año debe ser un entero positivo";
  }

  if (error !== null) {
    return `Entrada inválida: ${error}.`;
  }

  const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
  let dias = 0;

  switch (mes) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      dias = 31;
      break;
    case 4:
    case 6:
    case 9:
    case 11:
      dias = 30;
      break;
    case 2:
      dias = esBisiesto ? 29 : 28;
      break;
    default:
      return "Entrada inválida: el mes debe estar entre 1 y 12.";
  }

  return dias;
}


const mesEntrada = "2";
const anioEntrada = "2024";
console.log(obtenerDiasDelMes(mesEntrada, anioEntrada));


console.log("Prueba 1 (mes=2, año=2024):", obtenerDiasDelMes("2", "2024"));     
console.log("Prueba 2 (mes=2, año=1900):", obtenerDiasDelMes("2", "1900"));     
console.log("Prueba 3 (mes=2, año=2000):", obtenerDiasDelMes("2", "2000"));     
console.log("Prueba 4 (mes=11, año=2026):", obtenerDiasDelMes("11", "2026"));   
console.log("Prueba 5 (mes=13, año=2026):", obtenerDiasDelMes("13", "2026"));   
console.log("Prueba 6 (mes='abc', año=2026):", obtenerDiasDelMes("abc", "2026")); 