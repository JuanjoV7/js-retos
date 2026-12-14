# Odometro del ciclista
## 1. Enunciado resumido
- **Entradas:** `km` es numero decimal mayor o igual a 0 y `minutos` que vendria siendo un numero entero mayor a 0. Asumiendo datos validos sin condicionales ni los ciclos.
- **Salida:** Se espera un unico resumen en formato `Recorrido: <km> km (<millas> mi) | Duración: <horas> h <minutosRestantes> min | Velocidad: <velocidadKmH> km/h`. para mayor comprension y adherencia a lo establecido en el algoritmo.
**Restricciones:** Se usa solo `let` y `const` (sin la conocida como VAR), tampoco se usa concatenacion con `+` para el resumen, redondeo a 2 decimales utiliza el `Math.round(valor * 100) / 100` para millas y a 1 decimal con `Math.round(valor * 10) / 10` para la velocidad.

## 2. Formulas (estilo PSeInt)
Las siguientes, serian las formulas para la realizacion del caso.
`factorMillas <- 0.621371`
- `millas <- Redondear((km * factorMillas) * 100) / 100`
- `horas <- Trunc(minutos / 60)`
- `minutosRestantes <- minutos MOD 60`
- `velocidadKmH <- km / (minutos / 60)`
- `velocidadKmH <- Redondear(velocidadKmH * 10) / 10`

## 3. Solucion paso a paso
1. Declaramos las constantes (`km`, `minutos`) y la constante de transformacion (conversion) (`millasPorKm`).
2. Calculamos `millas` multiplicando `km` por `0.621371` y necesitamos redondearlos, redondeamos para 2 decimales.
3. obtenemos las horas completas con una divison entera (necesitamos= `minutos / 60`) y los minutos sobrantes con su respectivo residuo (`minutos % 60`).
4. Calculamos la velocidad promedio en km/h para esto, dividimos `km` entre el tiempo en HORAS (`minutos / 60`) y se redondea a 1 decimal y esto en una variable `let`.
5. Imprimimos el resultado con solo un console.log.

## 4. Traza del ejemplo (`km = 42.5`, `minutos = 125`)
| Paso | Operación | Resultado |
| :--- | :--- | :--- |
| 1. Factor de conversión | `0.621371` | `0.621371` |
| 2. Millas sin redondear | `42.5 * 0.621371` | `26.4082675` |
| 3. Millas (2 decimales) | `Math.round(26.4082675 * 100) / 100` | `26.41` |
| 4. Horas | `Math.floor(125 / 60)` | `2` |
| 5. Minutos restantes | `125 % 60` | `5` |
| 6. Velocidad sin redondear | `42.5 / (125 / 60)` | `20.4` |
| 7. Velocidad (1 decimal) | `Math.round(20.4 * 10) / 10` | `20.4` |

## 5. Tabla de pruebas
