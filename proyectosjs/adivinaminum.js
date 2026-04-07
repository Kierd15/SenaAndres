numero = parseInt(Math.random() * 51)
numeros = []

do {
    adivina = parseInt(prompt("Adivina el número: "))
    numeros.push(adivina)

    if (adivina < numero) {
        console.log("El numero a adivinar es mayor al que ingresaste")
    } else if (adivina > numero) {
        console.log("El numero a adivinar es menor al que ingresaste")
    } else {
        console.log("Felicidades, ese era el número correcto")
        break
    }
} while (adivina !== numero)

console.log("Los números que ingresaste fueron: " + numeros)
console.log("La cantidad de intentos fue: " + numeros.length)


