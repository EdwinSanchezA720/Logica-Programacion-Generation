console.log("logica-programación-2");
console.log("Edwin Eduardo Sánchez Aguilar CH65");

//alert("Bienvenid@s a mi primer ejecricio de logica de programación con javascript");


// Ingreso de temperatura y logica:
function ingreso() {
    let input = prompt("Ingresa la temperatura en grados Celsius");

    while (input === null || input.trim() === "" || isNaN(input)) {
        alert("El valor ingresado no es del tipo numérico");
        input = prompt("Ingresa la temperatura en grados Celsius");
    }

    let temp = Number(input);
    let farenheit = temp * 1.8 + 32;
    let kelvin = temp + 273.15;

    console.log(`${temp}°C equivalen a ${farenheit}°F`);
    console.log(`${temp}°C equivalen a ${kelvin}K`);
}


