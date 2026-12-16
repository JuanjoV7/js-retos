const monto = 187_000;

const DENOM_100_000 = 100_000;
const DENOM_50_000 = 50_000;
const DENOM_20_000 = 20_000;
const DENOM_10_000 = 10_000;
const DENOM_5_000 = 5_000;
const DENOM_2_000 = 2_000;
const DENOM_1_000 = 1_000;

let restante = monto;
let totalPiezas = 0;

const b100 = Math.floor(restante / DENOM_100_000);
restante %= DENOM_100_000;
totalPiezas += b100;

const b50 = Math.floor(restante / DENOM_50_000);
restante %= DENOM_50_000;
totalPiezas += b50;

const b20 = Math.floor(restante / DENOM_20_000);
restante %= DENOM_20_000;
totalPiezas += b20;

const b10 = Math.floor(restante / DENOM_10_000);
restante %= DENOM_10_000;
totalPiezas += b10;

const b5 = Math.floor(restante / DENOM_5_000);
restante %= DENOM_5_000;
totalPiezas += b5;

const b2 = Math.floor(restante / DENOM_2_000);
restante %= DENOM_2_000;
totalPiezas += b2;

const b1 = Math.floor(restante / DENOM_1_000);
restante %= DENOM_1_000;
totalPiezas += b1;

console.log(`100.000 x${b100}`);
console.log(`50.000 x${b50}`);
console.log(`20.000 x${b20}`);
console.log(`10.000 x${b10}`);
console.log(`5.000 x${b5}`);
console.log(`2.000 x${b2}`);
console.log(`1.000 x${b1}`);
console.log(`Total piezas: ${totalPiezas}`);