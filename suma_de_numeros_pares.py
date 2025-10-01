numero_limite = int(input("Introduce un número: "))

suma_de_pares = 0

for numero in range(1, numero_limite + 1):
    if numero % 2 == 0:
        suma_de_pares = suma_de_pares + numero

print("La suma de los números pares es:", suma_de_pares)