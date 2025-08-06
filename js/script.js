function mostrarMensaje(mensaje, tipo) {
    const mensajeElemento = document.getElementById("mensaje");

    mensajeElemento.innerText = mensaje;
    mensajeElemento.style.fontWeight = "bold";
    mensajeElemento.style.fontSize = "1.5em";

    if (tipo === "success") {
        mensajeElemento.style.color = "green";
    } else if (tipo === "error") {
        mensajeElemento.style.color = "red";
    }
}

function validarEntradas() {
    const valor1 = document.getElementById("valor1").value.trim();
    const valor2 = document.getElementById("valor2").value.trim();

    if (valor1 === "" || valor2 === "") {
        mostrarMensaje("Por favor, complete ambos campos.", "error");
        return false;
    }

    // Verificamos si son números válidos (enteros o decimales)
    if (isNaN(valor1) || isNaN(valor2)) {
        mostrarMensaje("Ingrese solo valores numéricos válidos.", "error");
        return false;
    }

    return true;
}

function sumar() {
    if (!validarEntradas()) return;

    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);
    let resultado = num1 + num2;

    document.getElementById("resultado").value = resultado;
    mostrarMensaje("Operación realizada correctamente.", "success");
}

function restar() {
    if (!validarEntradas()) return;

    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);
    let resultado = num1 - num2;

    document.getElementById("resultado").value = resultado;
    mostrarMensaje("Operación realizada correctamente.", "success");
}

function multiplicar() {
    if (!validarEntradas()) return;

    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);
    let resultado = num1 * num2;

    document.getElementById("resultado").value = resultado;
    mostrarMensaje("Operación realizada correctamente.", "success");
}

function dividir() {
    if (!validarEntradas()) return;

    let num1 = parseFloat(document.getElementById("valor1").value);
    let num2 = parseFloat(document.getElementById("valor2").value);

    if (num2 === 0) {
        document.getElementById("resultado").value = "Error: División por cero";
        mostrarMensaje("Error al intentar dividir por cero.", "error");
    } else {
        let resultado = num1 / num2;
        document.getElementById("resultado").value = resultado;
        mostrarMensaje("Operación realizada correctamente.", "success");
    }
}
