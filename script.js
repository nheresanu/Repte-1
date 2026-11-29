function sumar(nombre1, nombre2) {
  return nombre1 + nombre2;
}

function restar(nombre1, nombre2) {
  return nombre1 - nombre2;
}

function multiplicar(nombre1, nombre2) {
  return nombre1 * nombre2;
}

function dividir(nombre1, nombre2) {
  if (nombre2 === 0) {
    throw new RangeError("No se puede dividir entre cero");
  }

  return nombre1 / nombre2;
}

function modul(nombre1, nombre2) {
  if (nombre2 === 0) {
    throw new RangeError("No se puede calcular entre cero");
  }

  return nombre1 % nombre2;
}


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
    throw new Error("Operador desconocido: " + operador);
  }

  log("Resultado de la operacion: " + resultat);

  return resultat;
}

function appendDisplay(valor) {
    document.getElementById("muestra").value += valor;
}

function calcular() {
    const pantalla = document.getElementById("muestra");

    try {
        pantalla.value = eval(pantalla.value);
    } catch (error) {
        pantalla.value = "Error";
    }
}

function borrartodo() {
    document.getElementById("muestra").value = "";
}
