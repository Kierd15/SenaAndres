suma = 0.0



print()
print('Bienvenido al programa para calcular el promedio de notas')
print()

def calificaciones ():
    while True:
        try:
            nota = float(input('Ingrese una nota (Valores entre 1.0 y 5.0): '))
            if 1.0 <= nota <= 5.0:
                return nota
            else:
                print('Error, el valor tiene que ser entre 1.0 y 5.0')
        except ValueError: 
            print('Ingrese valores númericos')

for i in range (5):
    print()
    nota = calificaciones()
    suma += nota

promNot = suma / 5

print()
print(f'La media de las notas ingresadas es: {promNot:.1f}')

print()
if promNot >= 3.0:
    print('Usted Aprobó')
else:
    print('Usted Reprobó')