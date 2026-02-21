function cargar() {

    let opcion = document.getElementById("opcion").value;
    let contenedor = document.getElementById("contenido");

    if (opcion === "") {
        alert("Seleccione una opción");
        return;
    }

    if (opcion === "triangulo") {

        contenedor.innerHTML = `
            <h2>Área del Triángulo</h2>
            Base: <input type="number" id="base"><br><br>
            Altura: <input type="number" id="altura"><br><br>
            <button onclick="area()">Calcular</button>
            <div id="resultado"></div>
        `;

    } else if (opcion === "esfera") {

        contenedor.innerHTML = `
            <h2>Volumen de la Esfera</h2>
            Radio: <input type="number" id="radio"><br><br>
            en caso de no conocer el radio, puede ingresar el diametro aqui:
             <input type="number" id="diametro"><br><br>
            <button onclick="volumen()">Calcular</button>
            <div id="resultado"></div>
        `;

    } else if (opcion === "cambio") {

        contenedor.innerHTML = `
            <h2>Tipo de Cambio</h2>
            Cantidad en pesos: <input type="number" id="pesos"><br><br>
            <select id="moneda">
            
                <option value="dolar">Dólar</option>
                <option value="euro">Euro</option>
                <option value="yen">Yen</option>
                 <option value="otros">Otro tipo de conversion</option>
            </select>
            si la conversion no esta en lista ingrese la tasa de cambio aqui: <input type="number" id="tasa">
            <br><br>
            <button onclick="convertir()">Convertir</button>
            <div id="resultado"></div>
        `;
    }
}

function area() {
    let base = parseFloat(document.getElementById("base").value);
    let altura = parseFloat(document.getElementById("altura").value);

    if (!base || !altura) {
        alert("Ingrese valores válidos");
        return;
    }

    let resultado = (base * altura) / 2;
alert("El area del triangulo es: " + resultado.toFixed(2));
}

function volumen() {
    let radio = parseFloat(document.getElementById("radio").value);
let diametro = parseFloat(document.getElementById("diametro").value);
    if (!radio && !diametro) {
        alert("Ingrese un radio válido");
        return;
    }
    else if (!radio && diametro) {
        radio = diametro / 2;
    }

    let resultado = (4/3) * Math.PI * Math.pow(radio, 3);

    document.getElementById("resultado").innerHTML =
        "Volumen: " + resultado.toFixed(2);
}

function convertir() {
    let pesos = parseFloat(document.getElementById("pesos").value);
    let moneda = document.getElementById("moneda").value;
let tasaInput = parseFloat(document.getElementById("tasa").value);
    if (!pesos) {
        alert("Ingrese una cantidad válida");
        return;
    }

    let tasa;

    if (moneda === "dolar") tasa = 17;
    else if (moneda === "euro") tasa = 18;
    else if (moneda === "yen") tasa = 0.11;
    else if (moneda === "otros" && tasaInput) {
        tasa = tasaInput;
    } else {
        alert("Ingrese una tasa de cambio válida");
        return;
    }

    let resultado = pesos / tasa;

    document.getElementById("resultado").innerHTML =
        "Equivale a: " + resultado.toFixed(2) + " " + moneda;
}
function limpiar() {
    document.getElementById("contenido").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
}