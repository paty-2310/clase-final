var suma = 0;

while (true) {
    var numero = prompt("Introduce un número (0 para terminar)");
    var numeroParseado = parseInt(numero);

    if (numeroParseado == 0) {
    break;
    }

    suma = suma + numeroParseado;
}

alert("La suma total es: " + suma);