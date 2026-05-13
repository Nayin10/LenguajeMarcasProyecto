// BOTÓN

const boton = document.getElementById("btnCalcular");


// EVENTO CLICK

boton.addEventListener("click", calcularTotal);


// FUNCIÓN

function calcularTotal(){

    // OBTENER CANTIDAD

    let cantidad = parseInt(document.getElementById("cantidad").value);


    // OBTENER PRECIO

    let precio = parseFloat(document.getElementById("tipoEntrada").value);


    // CALCULAR TOTAL

    let total = cantidad * precio;


    // AÑADIR IVA 10%

    total = total * 1.10;


    // MOSTRAR RESULTADO

    document.getElementById("resultado").textContent =
    "Total con IVA: " + total.toFixed(2) + "€";

}