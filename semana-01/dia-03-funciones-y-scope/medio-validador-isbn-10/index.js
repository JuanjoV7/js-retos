
export function crearContador() {
  let cuenta = 0;
  return {
    incrementar: () => ++cuenta,
    valor: () => cuenta,
  };
}