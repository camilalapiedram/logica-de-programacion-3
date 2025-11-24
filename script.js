// Función para calcular factorial
function calcularFactorial(n) {
  let resultado = 1;
  for (let i = 1; i <= n; i++) {
    resultado *= i;
  }
  return resultado;
}

// Función principal
function pedirNumero() {
  let entrada = prompt("Ingresa un número para calcular su factorial:");

  // Validar si es número
  while (isNaN(entrada) || entrada.trim() === "") {
    alert("Error: Debes ingresar un número válido.");
    entrada = prompt("Ingresa un número para calcular su factorial:");
  }

  let numero = parseInt(entrada);

  // Calcular factorial
  let factorial = calcularFactorial(numero);

  // Mostrar resultado en consola
  console.log(`El factorial de ${numero} es: ${factorial}`);

  // Mostrar resultado en el DOM
  document.body.innerHTML = `<h2>El factorial de ${numero} es: ${factorial}</h2>`;
}

// Ejecutar programa
pedirNumero();
