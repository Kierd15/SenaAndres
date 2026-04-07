acumH = 0
acumM = 0
EstH = 0
EstM = 0
for i in range (5):
    sexo = input('Ingrese su género [M] masculino o [F] femenino: ').upper()
    print()
    est = float(input('Ingrese su estatura: '))
    print()
    if sexo == 'M':
        acumH += 1
        EstH += est
    else:
        acumM += 1
        EstM += est


print()
print(f'El promedio de estatura de los hombres es: {EstH/acumH:.2f}')
print()
print(f'El promedio de estatura de las mujeres es: {EstM/acumM:.2f}')
print()