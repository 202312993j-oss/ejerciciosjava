// ejercicios.js — Archivo JavaScript externo
// Contiene las funciones para los ejercicios del 5 al 10

// ─── Ejercicio 5: Área de un rectángulo ───────────────────────────────────────
function ejercicio5() {
  var base = 10;
  var altura = 5;
  var area = base * altura;

  document.getElementById("base").textContent = base;
  document.getElementById("altura").textContent = altura;
  document.getElementById("resultado").textContent =
    "Área del rectángulo = " + area + " unidades²";
}

// ─── Ejercicio 6: Celsius a Fahrenheit ───────────────────────────────────────
function ejercicio6() {
  var celsius = 25;
  var fahrenheit = (celsius * 9 / 5) + 32;

  document.getElementById("celsius").textContent = celsius + " °C";
  document.getElementById("resultado").textContent =
    celsius + " °C = " + fahrenheit + " °F";
}

// ─── Ejercicio 7: Descuento de producto ──────────────────────────────────────
function ejercicio7() {
  var precioOriginal = 100;
  var porcentajeDescuento = 20;
  var montoDescuento = precioOriginal * (porcentajeDescuento / 100);
  var precioFinal = precioOriginal - montoDescuento;

  document.getElementById("precio-original").textContent =
    "S/ " + precioOriginal.toFixed(2);
  document.getElementById("descuento-monto").textContent =
    porcentajeDescuento + "% → -S/ " + montoDescuento.toFixed(2);
  document.getElementById("resultado").textContent =
    "Precio final: S/ " + precioFinal.toFixed(2);
}

// ─── Ejercicio 8: Tabla de multiplicar del 7 ─────────────────────────────────
function ejercicio8() {
  var numero = 7;
  var tabla = document.getElementById("tabla");
  var html = "";

  for (var i = 1; i <= 10; i++) {
    var resultado = numero * i;
    html += "<tr>";
    html += "  <td>" + numero + " × " + i + "</td>";
    html += "  <td>= " + resultado + "</td>";
    html += "</tr>";
  }

  tabla.innerHTML = html;
}

// ─── Ejercicio 9: Contar números pares ───────────────────────────────────────
function ejercicio9() {
  var numeros = [4, 7, 10, 13, 16, 21];
  var contadorPares = 0;

  for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
      contadorPares++;
    }
  }

  document.getElementById("lista").textContent = numeros.join(", ");
  document.getElementById("total").textContent = numeros.length + " números";
  document.getElementById("resultado").textContent =
    "Cantidad de números pares: " + contadorPares;
}

// ─── Ejercicio 10: Nivel de rendimiento académico ────────────────────────────
function ejercicio10() {
  var promedio = 17;
  var nivel;

  if (promedio >= 17) {
    nivel = "EXCELENTE";
  } else if (promedio >= 14) {
    nivel = "BUENO";
  } else if (promedio >= 11) {
    nivel = "REGULAR";
  } else {
    nivel = "BAJO";
  }

  document.getElementById("promedio").textContent = promedio;
  document.getElementById("resultado").textContent =
    "Nivel de rendimiento: " + nivel;
}
