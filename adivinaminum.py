import random

numero = random.randint(1, 50)
#intentos = 0
numeros = []

while True:
    print()
    adivina = int(input("Adivina el número:  "))
#    intentos += 1
    numeros.append(adivina)
    if adivina < numero:
        print()
        print("El número a adivinar es mayor al que ingresaste")
    elif adivina > numero:
        print()
        print('El número a adivinar es menor al que ingresaste')
    else:
        print()
        print('felicidades, ese era el número correcto')
        break

print()
print(f'Los números que ingresaste fueron: {numeros}')
print(f'La cantidad de intentos fue: {len(numeros)}')