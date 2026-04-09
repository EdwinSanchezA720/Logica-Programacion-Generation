console.log("logica-progremación-1");
console.log("Edwin Eduardo Sánchez Aguilar CH65");

//alert("Bienvenid@s a mi primer ejecricio de logica de programación con javascript");


// Ingreso de numeros y logica:
function ingreso(){

    let numeros = [];
    
    for (let i = 0; i < 3; i++) {
        let num = Number(prompt("Ingresa el " + (i+1) + "º numero: "));
        numeros.push(num);
    }
    
    console.log("Primer numero: " + numeros[0])
    console.log("Segundo numero: " + numeros[1])
    console.log("Tercer numero: " + numeros[2])

    if (numeros[0] === numeros[1] && numeros[0] === numeros[2] && numeros[1] === numeros[2]){
        console.log("Los numeros son iguales");
    }
    
    for(let j = 0;j < numeros.length; j++){
        for(let w = 0;w < numeros.length - 1; w++){
            if(numeros[w] > numeros[w + 1]){
                let orden = numeros[w];
                numeros[w] = numeros[w + 1];
                numeros[w + 1] = orden;
            }   
        }
    }
    console.log("Numeros en orden ascendente: " + numeros);
    
    for(let j = 0;j < numeros.length; j++){
        for(let w = 0;w < numeros.length - 1; w++){
            if(numeros[w] < numeros[w + 1]){
                let orden = numeros[w];
                numeros[w] = numeros[w + 1];
                numeros[w + 1] = orden;
            }   
        }
    }
    console.log("Numeros en orden descendente: " + numeros);

}


