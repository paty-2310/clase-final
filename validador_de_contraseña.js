var claveCorrecta = "1234";
var intentoUsuario;

do {
    intentoUsuario = prompt("Por favor, introduce tu contraseña");
} while (intentoUsuario != claveCorrecta);

alert("Contraseña correcta. Acceso concedido.");