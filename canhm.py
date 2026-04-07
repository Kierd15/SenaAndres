acumH = 0
acumM = 0
EstH = 0
EstM = 0
contador = 0
print(' --- Promedio de estatura --- ')

while contador < 5:
    print()
    print(f'Empleado No. {contador + 1}')
    contador +=1
    print()
    nombre = input('Ingrese su nombre y apellidos: ')
    print()
    id = input('Ingrese su identificación: ')
    print()
    sexo = input('Ingrese su género [M] masculino o [F] femenino: ').upper()
    print()
    while True:
        try:
            est = float(input('Ingrese su estatura: '))
            break
        except ValueError:
            print('Error, ingrese un dato válido.')
    if sexo == 'M':
        acumH += 1
        EstH += est
    else:
        acumM += 1
        EstM += est
print()


print()
print(f'El promedio de estatura de los hombres es: {EstH/acumH:.2f}')
print()
print(f'El promedio de estatura de las mujeres es: {EstM/acumM:.2f}')
print()
print (f'La cantidad de hombres es de {acumH} y la cantidad de mujeres es {acumM}')
print()