print('---- Promedio de Calificaciones ----')
print()
#Datos Personales
Id = input('Ingrese su Identificación: ')
N = input('Ingrese su Nombre (No apellidos): ')
A = input('Ingrese sus Apellidos: ')

#Calificaciones


def obtenerCalificaciones(mensaje):
    while True:
        try:
            calificacion = float(input(mensaje))
            if 1.0 <= calificacion <= 5.0:
                return calificacion
            else:
                print('Error, el valor tiene que ser entre 1.0 y 5.0')
        except ValueError:
            print('Ingrese valores númericos')


C1 = obtenerCalificaciones('Su calificación I (Valores entre 1.0 y 5.0): ')
C2 = obtenerCalificaciones('Su calificación II (Valores entre 1.0 y 5.0): ')
C3 = obtenerCalificaciones('Su calificación III (Valores entre 1.0 y 5.0): ')
C4 = obtenerCalificaciones('Calificación examen final (Valores entre 1.0 y 5.0): ')

#Calcular promedio

PromEst = (C1 + C2 + C3 + C4)/4

#Mostrar resultado

if PromEst > 3.5:
    print('Usted Aprobó')
else:
    print('Usted Reprobó')

print()
print(f'Su calificación final es de {PromEst:.1f}')

if 4.5 <= PromEst <= 5.0:
    print('¡Excelente!  Usted Aprobó con la máxima distinción.')
elif 3.9 < PromEst <= 4.4:
    print('¡Bueno!  Usted Aprobó con un buen desempeño.')
elif 3.6 <= PromEst <= 3.9:
    print('Regular (Mínimo). Usted Aprobó.')
else:
    # Cubre todos los casos menores o iguales a 3.5
    print('Reprobó. Debe mejorar su rendimiento.')





