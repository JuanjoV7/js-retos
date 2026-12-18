function esDigito(caracter) {
  return caracter >= "0" && caracter <= "9";
}

const valorCaracter = (caracter, posicion) => {
  if (esDigito(caracter)) {
    return Number(caracter);
  }
  if (caracter === "X" && posicion === 9) {
    return 10;
  }
  return null;
};

function esIsbn10Valido(isbn) {
  const texto = isbn.toUpperCase();

  if (texto.length !== 10) {
    return false;
  }

  let suma = 0;
  for (let i = 0; i < texto.length; i++) {
    const valor = valorCaracter(texto[i], i);
    if (valor === null) {
      return false;
    }
    suma += valor * (10 - i);
  }

  return suma % 11 === 0;

}

export function crearContador() {
  let cuenta = 0;
  return {
    incrementar: () => ++cuenta,
    valor: () => cuenta,
  };
}