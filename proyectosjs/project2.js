console.log()
console.log('Bienvenido al programa para ver promedio de edades')
console.log()

sumaEdad = 0

for (let i = 0; i < 10; i++) {
    edad = parseInt(prompt('Ingrese la edad de la persona: ' + (i + 1)))
    console.log()
    sumaEdad += edad
}

promedio = sumaEdad / 10

console.log('El promedio de edades es: ' + promedio)