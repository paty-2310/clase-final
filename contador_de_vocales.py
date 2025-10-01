frase = input("Introduce un texto para contar sus vocales: ")

contador = 0

for letra in frase:
    if letra == 'a' or letra == 'e' or letra == 'i' or letra == 'o' or letra == 'u' or letra == 'A' or letra == 'E' or letra == 'I' or letra == 'O' or letra == 'U':
        contador = contador + 1

print("El número de vocales en el texto es:", contador)