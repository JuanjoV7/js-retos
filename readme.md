cajero sin ciclos

entregar un monto en pesos colombianos con la menor cantidad de billetes/monedas posible. denominaciones: 100.000, 50.000, 20.000, 10.000, 5.000, 2.000 y 1.000

entrada: monto (entero >= 0, multiplo de 1.000)
salida: cantidad por denominacion (7 lineas) + total de piezas
restricciones: sin ciclos, arreglos, condicionales ni var. template literals

solucion paso a paso
declarar monto y una constante por denominacion (100_000, 50_000, ...)
let restante = monto y let totalPiezas = 0
para cada denominacion (de mayor a menor): cantidad con Math.floor(restante / den), actualizar con restante %= den, acumular con totalPiezas += cantidad.
imprimir cada denominacion y el total con template literals.
traza: monto = 187000
paso	denominacion	restante antes	cantidad	restante despues	totalPiezas
1	100.000	187000	1	87000	1
2	50.000	87000	1	37000	2
3	20.000	37000	1	17000	3
4	10.000	17000	1	7000	4
5	5.000	7000	1	2000	5
6	2.000	2000	1	0	6
7	1.000	0	0	0	6
estrategia voraz

funciona porque cada denominacion es multiplo de las menores, asi que usar siempre el billete mas grande posible garantiza el minimo de piezas. con denominaciones arbitrarias (ej. 7.000 y 5.000) podria fallar.

tabla de pruebas

#	monto	esperado	obtenido	ok
1	187000	100k x1, 50k x1, 20k x1, 10k x1, 5k x1, 2k x1, 1k x0 · total: 6		
2	9000	5k x1, 2k x2, resto x0 · total: 3		
3	0	todas x0 · total: 0		
4	1000	1k x1, resto x0 · total: 1		
5				
6				
complejidad
temporal: O(1) — 7 divisiones y 7 modulos fijos, no depende del monto.
espacial: O(1) — numero fijo de variables.