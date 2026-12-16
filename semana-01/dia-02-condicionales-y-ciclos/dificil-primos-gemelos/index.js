const entradaTexto = "20";
const N = Number(entradaTexto);

let operaciones = 0;
let parejasTexto = "";
let cantidadParejas = 0;
let esValido = true;

if (
  entradaTexto === null ||
  String(entradaTexto).trim() === "" ||
  Number.isNaN(N) ||
  !Number.isInteger(N) ||
  N < 2
) {
  console.log("Entrada inválida: N debe ser un entero mayor o igual a 2.");
  esValido = false;
} else if (N > 100000) {
  console.log("Entrada inválida: N debe ser menor o igual a 100000.");
  esValido = false;
}