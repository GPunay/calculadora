function colorTextoCorrecto(){
    color = document.getElementById("mensaje").style.color = "green";
    document.getElementById("mensaje").style.fontWeight = "bold";
    document.getElementById("mensaje").style.fontSize = "1.5em";
    document.getElementById("mensaje").style.color = color;
}

function colorTextoError(){
    color = document.getElementById("mensaje").style.color = "red";
    document.getElementById("mensaje").style.fontWeight = "bold";
    document.getElementById("mensaje").style.fontSize = "1.5em";
    document.getElementById("mensaje").style.color = color;
}

function sumar(){
    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);
    let resultado = num1 + num2;
    document.getElementById("resultado").value = resultado;
    document.getElementById("mensaje").innerText = "Operación realizada correctamente.";
    colorTextoCorrecto();
}

function restar(){
    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);
    let resultado = num1 - num2;
    document.getElementById("resultado").value = resultado;
    document.getElementById("mensaje").innerText = "Operación realizada correctamente.";
    colorTextoCorrecto();
}

function multiplicar(){
    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);
    let resultado = num1 * num2;
    document.getElementById("resultado").value = resultado;
    document.getElementById("mensaje").innerText = "Operación realizada correctamente.";
    colorTextoCorrecto();
}

function dividir(){
    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);
    if (num2 === 0) {
        document.getElementById("resultado").value = "Error: División por cero";
        document.getElementById("mensaje").innerText = "Error al intentar dividir por cero.";
        colorTextoError();
    } else {
        let resultado = num1 / num2;
        document.getElementById("resultado").value = resultado;
        document.getElementById("mensaje").innerText = "Operación realizada correctamente.";
        colorTextoCorrecto();
    }
}