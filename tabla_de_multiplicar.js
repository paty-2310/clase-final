var numero = prompt("Dame un número:");
var numeroParseado = parseInt(numero);

for (var i = 1; i <= 10; i = i + 1) {
    var resultado = numeroParseado * i;
    console.log(numeroParseado + " x " + i + " = " + resultado);
}