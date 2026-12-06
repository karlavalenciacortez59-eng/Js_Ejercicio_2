function obtenerNumeros() {
    let numero1 = parseFloat(document.getElementById("numero1").value);
    let numero2 = parseFloat(document.getElementById("numero2").value);

    if (isNaN(numero1) || isNaN(numero2)) {
        alert("Por favor, ingrese los dos numeros.");
        return null;
    }

    return [numero1, numero2];
}

function mostrarResultado(valor) {
    document.getElementById("resultado").textContent = valor;
}

function sumar() {
    let numeros = obtenerNumeros();
    if (numeros === null) {
        return;
    }

    mostrarResultado(numeros[0] + numeros[1]);
}

function multiplicar() {
    let numeros = obtenerNumeros();
    if (numeros === null) {
        return;
    }

    mostrarResultado(numeros[0] * numeros[1]);
}