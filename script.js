/**
 * Suma dos números.
 * @param {number} nombre1
 * @param {number} nombre2
 * @returns {number}
 */
function sumar(nombre1, nombre2) {
  return nombre1 + nombre2;
}

/**
 * Resta el segundo número al primero.
 * @param {number} nombre1
 * @param {number} nombre2
 * @returns {number}
 */
function restar(nombre1, nombre2) {
  return nombre1 - nombre2;
}

/**
 * Multiplica dos números.
 * @param {number} nombre1
 * @param {number} nombre2
 * @returns {number}
 */
function multiplicar(nombre1, nombre2) {
  return nombre1 * nombre2;
}

/**
 * Divide dos números y lanza un error si se intenta dividir entre cero.
 * @param {number} nombre1
 * @param {number} nombre2
 * @returns {number}
 */
function dividir(nombre1, nombre2) {
  if (nombre2 === 0) {
    throw new RangeError("No es posible dividir entre 0");
  }
  return nombre1 / nombre2;
}

/**
 * Calcula el módulo o residuo entre dos números y controla si el divisor es cero.
 * @param {number} nombre1
 * @param {number} nombre2
 * @returns {number}
 */
function modul(nombre1, nombre2) {
  if (nombre2 === 0) {
    throw new RangeError("No es posible calcular el módulo entre 0");
  }
  return nombre1 % nombre2;
}

/**
 * Comprueba el operador y ejecuta la función correspondiente.
 * @param {number} nombre1
 * @param {string} operador
 * @param {number} nombre2
 * @returns {number}
 */
function operar(nombre1, operador, nombre2) {
  let resultat;

  if (operador === "+") {
    resultat = sumar(nombre1, nombre2);
  } else if (operador === "-") {
    resultat = restar(nombre1, nombre2);
  } else if (operador === "*") {
    resultat = multiplicar(nombre1, nombre2);
  } else if (operador === "/") {
    resultat = dividir(nombre1, nombre2);
  } else if (operador === "%") {
    resultat = modul(nombre1, nombre2);
  } else {
    throw new Error("Operador no válido");
  }

  console.log("Resultado de la operacion:", resultat);
  return resultat;
}

/**
 * Busca dónde está el operador en el texto de la pantalla para separar los dos números.
 * @param {string} texto
 * @returns {string | null}
 */
function buscarOperador(texto) {
  const operadores = ["+", "-", "*", "/", "%"];

  // Empezamos desde el índice 1 por si el primer número es negativo (ej: -5+3)
  for (let i = 1; i < texto.length; i++) {
    if (operadores.includes(texto[i])) {
      return texto[i];
    }
  }

  return null;
}

/**
 * Calcula el porcentaje de un número.
 * @param {number} nombre1 - Cantidad base.
 * @param {number} nombre2 - Porcentaje que se quiere calcular.
 * @returns {number}
 */
function porcentaje(nombre1, nombre2) {
  return (nombre1 * nombre2) / 100;
}

/**
 * Lee lo que hay en la pantalla, convierte los números y calcula el resultado.
 * @param {string} expresion
 * @returns {number}
 */
function evaluarPantalla(expresion) {
  const texto = expresion.trim();
  if (texto === "") {
    throw new Error("Escribe una operación primero");
  }

  const operador = buscarOperador(texto);
  if (!operador) {
    throw new Error("Falta un operador válido");
  }

  const indice = texto.indexOf(operador, 1);
  const parte1 = texto.slice(0, indice);
  const parte2 = texto.slice(indice + 1);

  if (parte1 === "" || parte2 === "") {
    throw new Error("La operación está incompleta");
  }

  const num1 = parseFloat(parte1);
  const num2 = Number(parte2);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    throw new Error("Alguno de los valores no es un número válido");
  }

  console.log("Números convertidos:", num1, operador, num2);
  return operar(num1, operador, num2);
}

/**
 * Añade un carácter a la pantalla. Si antes había un error, limpia primero.
 * @param {string} valor
 */
function appendDisplay(valor) {
  const pantalla = document.getElementById("muestra");

  if (
    pantalla.value.startsWith("No es posible") ||
    pantalla.value.startsWith("Operador") ||
    pantalla.value.startsWith("Escribe") ||
    pantalla.value.startsWith("Falta") ||
    pantalla.value.startsWith("La operación") ||
    pantalla.value.startsWith("Alguno") ||
    pantalla.value === "Infinity" ||
    pantalla.value === "-Infinity" ||
    pantalla.value === "NaN"
  ) {
    pantalla.value = "";
  }

  pantalla.value += valor;
}
/**
 * Evalúa una expresión matemática con paréntesis.
 * Comprueba que los caracteres sean válidos.
 * @param {string} expresion
 * @returns {number}
 */
/**
 * Evalúa expresiones matemáticas con paréntesis y porcentajes.
 * @param {string} expresion
 * @returns {number}
 */
function evaluarParentesis(expresion) {
  let texto = expresion.trim();

  if (texto === "") {
    throw new Error("Escribe una operación primero");
  }

  if (!/^[0-9+\-*/%.()\s]+$/.test(texto)) {
    throw new Error("La expresión contiene caracteres no válidos");
  }

  // Comprueba los paréntesis
  let contador = 0;

  for (const caracter of texto) {
    if (caracter === "(") contador++;
    if (caracter === ")") contador--;

    if (contador < 0) {
      throw new Error("Paréntesis incorrectos");
    }
  }

  if (contador !== 0) {
    throw new Error("Falta cerrar un paréntesis");
  }

  try {
    // Convierte los porcentajes relativos a sumas y restas.
    // Ejemplo: 200+10% pasa a ser 200+(200*10/100)
    texto = texto.replace(
      /(\d+(?:\.\d+)?|\([^()]+\))([+-])(\d+(?:\.\d+)?)%/g,
      "($1$2($1*$3/100))"
    );

    // Convierte los porcentajes normales.
    // Ejemplo: 200*10% pasa a ser 200*10/100
    texto = texto.replace(
      /(\d+(?:\.\d+)?|\([^()]+\))%/g,
      "($1/100)"
    );

    const resultado = Function(
      '"use strict"; return (' + texto + ')'
    )();

    if (typeof resultado !== "number" || !Number.isFinite(resultado)) {
      throw new Error("Resultado no válido");
    }

    return resultado;

  } catch (error) {
    if (error instanceof RangeError) throw error;
    throw new Error("Operación matemática no válida");
  }
}
/**
 * Ejecuta el cálculo al pulsar '=' y muestra el resultado o el mensaje de error.
 */
function calcular() {
  const pantalla = document.getElementById("muestra");

  try {
    const resultado = evaluarParentesis(pantalla.value);
    pantalla.value = resultado;
  } catch (error) {
    console.error(error.message);
    pantalla.value = error.message;
  }
}
/**
 * Borra toda la pantalla.
 */
function borrartodo() {
  document.getElementById("muestra").value = "";
  console.log("Pantalla borrada");
} 
// Borrar un elemento

function borraruno() {
    const pantalla = document.getElementById("muestra");

    pantalla.value = pantalla.value.slice(0, -1);
}
