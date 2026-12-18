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

export function crearContador() {
  let cuenta = 0;
  return {
    incrementar: () => ++cuenta,
    valor: () => cuenta,
  };
}