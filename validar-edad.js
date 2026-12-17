// 1. Variables para las reglas de negocio (edad mínima y máxima permitida)
const edadMinima = 18;
const edadMaxima = 120;

// 2. Función que recibe una edad y evalúa las reglas
function validarEdadRegistro(edadUsuario) {
  // Validación básica por si el dato no es un número válido o es negativo
  if (typeof edadUsuario !== "number" || Number.isNaN(edadUsuario) || edadUsuario < 0) {
    return "Dato inválido: ingresa una edad numérica mayor o igual a 0.";
  }

  // Nueva condición: validar que no supere la edad máxima permitida
  if (edadUsuario > edadMaxima) {
    return `No cumple (${edadUsuario} años): supera la edad máxima permitida de ${edadMaxima} años.`;
  }

  // Comparación con la edad mínima permitida
  if (edadUsuario >= edadMinima) {
    return `Cumple (${edadUsuario} años): registro permitido.`;
  } else {
    return `No cumple (${edadUsuario} años): se requieren al menos ${edadMinima} años.`;
  }
}

// 3. Pruebas con distintos escenarios (positivos, límites, frontera y negativos)
console.log(validarEdadRegistro(25));  // Escenario positivo
console.log(validarEdadRegistro(18));  // Valor frontera inferior (edad mínima exacta)
console.log(validarEdadRegistro(120)); // Valor frontera superior (edad máxima exacta)
console.log(validarEdadRegistro(125)); // Nueva condición: supera la edad máxima
console.log(validarEdadRegistro(16));  // Escenario negativo (menor de edad)
console.log(validarEdadRegistro(-1));  // Dato inválido / borde
console.log(validarEdadRegistro("abcd")); // No es un número
