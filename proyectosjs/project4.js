console.log()
console.log('Bienvenido al programa para ver promedio de calificaciones')
console.log()

sumanotas = 0

for (let i = 0; i < 5; i++) {
    calificacion = parseFloat(prompt('Ingrese su nota que desea: ' + (i + 1)))
    console.log()

    while (calificacion < 1.0 || calificacion > 5.0) {
        console.log('La nota debe estar entre 1.0 y 5.0')
        calificacion = parseFloat(prompt('Ingrese su nota que desea: ' + (i + 1)))
    }
    sumanotas += calificacion
}


promedio = sumanotas / 5
console.log('El promedio de las notas es: ' + promedio.toFixed(1))