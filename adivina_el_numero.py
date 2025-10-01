numero_secreto = 7

while True:
    suposicion = int(input("Adivina el número: "))

    if suposicion < numero_secreto:
        print("El número es más alto.")
    elif suposicion > numero_secreto:
        print("El número es más bajo.")
    else:
        print("¡Correcto! Has adivinado el número.")
        break