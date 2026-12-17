// 1. Variable para la regla de negocio (edad mínima requerida)
const edadMinima = 18;

// 2. Función que recibe una edad y evalúa la regla
function validarEdadRegistro(edadUsuario) {
  // Validación básica por si el dato no es un número válido o es negativo
  if (typeof edadUsuario !== "number" || Number.isNaN(edadUsuario) || edadUsuario < 0) {
    return "Dato inválido: ingresa una edad numérica mayor o igual a 0.";
  }

  // Comparación con la edad mínima permitida
  if (edadUsuario >= edadMinima) {
    return `Cumple (${edadUsuario} años): registro permitido.`;
  } else {
    return `No cumple (${edadUsuario} años): se requieren al menos ${edadMinima} años.`;
  }
}

// 3. Pruebas con distintos escenarios (positivos, límite y negativos)
console.log(validarEdadRegistro(25)); // Escenario positivo
console.log(validarEdadRegistro(18)); // Valor frontera (edad mínima exacta)
console.log(validarEdadRegistro(16)); // Escenario negativo (menor de edad)
console.log(validarEdadRegistro(-1)); // Dato inválido / borde
console.log(validarEdadRegistro("abcd")); // No es un número
