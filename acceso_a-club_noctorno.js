let edad = parseInt(prompt("¿Cuál es tu edad?"));
let tieneDinero = prompt("¿Tienes dinero? (responde 'si' o 'no')");

if (edad >= 18 && tieneDinero.toLowerCase() === "si") {
    alert("Bienvenido al club nocturno.");
} else {
    alert("Lo siento, no puedes entrar.");
}