sumaEdad = 0


print()
print('Bienvenido al programa para calcular el promedio de edad')
print()

for i in range (10):
    print()
    edad = int(input('Ingrese su edad: '))
    sumaEdad += edad

promEdad = sumaEdad / 10

print(f'El promedio de edad es: {promEdad:.0f} años')


