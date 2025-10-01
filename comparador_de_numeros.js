let numero1 = parseFloat(prompt("Introduce el primer número:"));
let numero2 = parseFloat(prompt("Introduce el segundo número:"));

if (numero1 > numero2) {
    console.log("El primer número es mayor.");
} else if (numero2 > numero1) {
    console.log("El segundo número es mayor.");
} else {
    console.log("Los dos números son iguales.");
}