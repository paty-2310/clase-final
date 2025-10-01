let dia = prompt("Introduce un día de la semana:");

switch (dia.toLowerCase()) {
    case "lunes":
    case "martes":
    case "miércoles":
    case "jueves":
    case "viernes":
    alert("Es un día laboral.");
    break;
    case "sábado":
    case "domingo":
    alert("Es fin de semana.");
    break;
    default:
    alert("Eso no es un día de la semana válido.");
    break;
}