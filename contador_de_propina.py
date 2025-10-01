cuenta = float(input("\nPor favor, introduce el total de la cuenta: "))
porcentaje = int(input("Introduce el porcentaje de propina que deseas dar: "))

propina = cuenta * (porcentaje / 100)
total_final = cuenta + propina

print("\n--- Desglose de la cuenta ---")
print(f"Costo de la comida: {cuenta}")
print(f"Propina: {propina}")
print(f"Total a pagar: {total_final}")