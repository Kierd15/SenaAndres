suma = 0


print()
print('Bienvenido al programa para calcular la media de números')
print()

for i in range (3):
    print()
    num = int(input('Ingrese un número: '))
    suma += num

media = suma / 3

print(f'La media de los números ingresados es: {media:.0f}')