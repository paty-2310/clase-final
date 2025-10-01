const TASA_DE_CAMBIO = 0.95;

let dolares = prompt("Introduce la cantidad en dólares:");
let cantidadDolares = parseFloat(dolares);

let euros = cantidadDolares * TASA_DE_CAMBIO;

console.log(cantidadDolares + " dólares son " + euros + " euros.");