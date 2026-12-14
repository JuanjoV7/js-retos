// Variables 
const km = 42.5;
const minutos = 125;
const millasPorKm = 0.621371;

// calculos
const millas = Math.round(km * millasPorKm * 100) / 100;
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
let velocidadKmH = km / (minutos / 60);
velocidadKmH = Math.round(velocidadKmH * 10) / 10;


console.log(`Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadKmH} km/h`);