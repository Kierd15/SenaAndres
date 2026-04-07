console.log()
console.log('Bienvenido al programa para ver promedio de edades')
console.log()

suma = 0

for (let i = 0; i < 3; i++) {
    num = parseInt(prompt('Ingrese el número que desea: ' + (i + 1)))
    console.log()
    suma += num
}

promedio = suma / 3

console.log('El promedio de los números es: ' + promedio)