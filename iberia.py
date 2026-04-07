dolarapesos = 3732
total = 0
metpago = 0
print()

while True:
    print()
    print('--- Menú de Iberia Airlines ---')
    print()
    print('1. Ver vuelos disponibles ')
    print('2. Comprar tiquiete ')
    print("3. Salir ")
    print()
    opcion = int(input('Seleccione una opción: '))

    if opcion == 1:
        print()
        print('--- Vuelos disponibles ---')
        print()
        print('1. Bogotá - Madrid --------- $1500 ')
        print('2. Madrid - Bogotá --------- $1400 ')
        print('3. Cali - Miami ------------ $500 ')
        print('4. Bogotá - New York ------- $600 ')
        print('5. Bogotá - Buenos Aires --- $1500 ')
        print('6. Bogotá - Sao Paulo ------ $1500 ')

    elif opcion == 2:
        print()
        print('--- Comprar Tiquete ---')
        print()
        print('1. Bogotá - Madrid --------- $1500 ')
        print('2. Madrid - Bogotá --------- $1400 ')
        print('3. Cali - Miami ------------ $500 ')
        print('4. Bogotá - New York ------- $600 ')
        print('5. Bogotá - Buenos Aires --- $650 ')
        print('6. Bogotá - Sao Paulo ------ $400 ')
        print()
        numVuelo = int(input('Seleccione un destino: '))

        if numVuelo == 1:
            costo = 1500
            trayecto = 'Bogotá - Madrid'
        elif numVuelo == 2:
            costo = 1400
            trayecto = 'Madrid - Bogotá'
        elif numVuelo == 3:
            costo = 500
            trayecto = 'Cali - Miami'
        elif numVuelo == 4:
            costo = 600
            trayecto = 'Bogotá - New York'
        elif numVuelo == 5:
            costo = 650
            trayecto = 'Bogotá - Buenos Aires'
        elif numVuelo == 6:
            costo = 400
            trayecto = 'Bogotá - Sao Paulo'
        else:
            print('Opción no válida.')
            continue
        print()
        edad = int(input('Ingrese su edad: '))
        print()
        peso = float(input('Ingrese el peso de su equipaje: '))

        if 5 < edad > 70:
            tarifa = 0
        else:
            tarifa = costo * 0.5
        
        if peso > 20:
            excesoPeso = peso - 20
            excesoCosto = excesoPeso * 30
        else:
            excesoCosto = 0

        total = costo + tarifa + excesoCosto

        print()
        print('Con que moneda desea pagar?')
        print()
        print('1. Dolares (USD)')
        print('2. Pesos Colombianos (COP)')
        print()
        metPago = int(input('Seleccione una opción: '))

        print()
        print('--- Factura ---')
        print()
        print(f'Ruta: {trayecto}')
        print(f'Valor base: ${costo} USD')
        print(f'Tarifa Aeropuertaria: ${tarifa:.2f} USD')
        print(f'Exceso de equipaje: ${excesoCosto:.2f} USD')

        if metpago == 2:
            totalCOP = total * dolarapesos
            print(f'Total a pagar: ${total:.2f} USD = ${totalCOP:,.0f} COP')
        else:
            print(f'Total a pagar: ${total:.2f} USD')
    

    elif opcion == 3:
        print()
        print('Gracias por confiar en nosotros. ¡Buen Viaje!.')
        break

    else:
        print('Opción no válida. Vuelva a intentar.')
        



















