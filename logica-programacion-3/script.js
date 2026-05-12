console.log("logica-programación-3");
console.log("Edwin Eduardo Sánchez Aguilar CH65");

//alert("Bienvenid@s a mi tercer ejecricio de logica de programación con javascript");


// Ingreso de temperatura y logica:
function ingreso() {
    let input = prompt("Ingresa un numero entero");

    // Validar entrada
    while (input === null || input.trim() === "" || isNaN(input)) {
        alert("El valor ingresado no es numérico");
        input = prompt("Ingresa un numero entero");
    }

    // Convertir a número
    let num = parseInt(input);

    // Validar que sea entero positivo
    while (num < 0 || !Number.isInteger(num)) {
        alert("Ingresa un número entero positivo");
        input = prompt("Ingresa un numero entero");
        num = parseInt(input);
    }

    // Calcular factorial
    let factorial = 1;

    for (let i = num; i >= 1; i--) {
        factorial *= i;
    }

    console.log(`El factorial de ${num} es: ${factorial}`);
}
