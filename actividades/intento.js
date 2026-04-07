function sumar() {
    n1=parseInt(document.getElementById("num1").value)
    n2=parseInt(document.getElementById("num2").value)
    suma=n1+n2
    //mostrar el input
    document.getElementById("resultado").value=suma
    //mostrar en h1
    texto=document.getElementById("resultext").textContent

    document.getElementById("resultext").textContent=texto+suma
}

function prIva() {
    n1=parseInt(document.getElementById("compra").value)

    n2=parseInt(document.getElementById("valIva").value)

    multiplicacion=(n1*n2)/100

    iva=multiplicacion+n1




    document.getElementById("resultadoIva").value=iva

    textoo=document.getElementById("resulIva").textContent

    document.getElementById("resulIva").textContent=textoo+iva
}


function Square(){
    n1=parseInt(document.getElementById("cuadrado").value)

    area=n1*n1
    perimetro=n1+n1+n1+n1

    document.getElementById("resulArea").value=area
    document.getElementById("resulPerimetro").value=perimetro

    textoArea=document.getElementById("Area").textContent
    textoPerimetro=document.getElementById("Perimetro").textContent

    document.getElementById("Area").textContent=textoArea+area+"cm²"
    document.getElementById("Perimetro").textContent=textoArea+perimetro
}


function Ud(){
    n1=parseInt(document.getElementById("entero").value)

    decena=Math.floor(n1/10)
    unidad=n1%10

    document.getElementById("resulDec").value=decena
    document.getElementById("resulUn").value=unidad

    textoDec=document.getElementById("decenas").textContent
    textoUn=document.getElementById("unidades").textContent

    document.getElementById("decenas").textContent=textoDec+decena
    document.getElementById("unidades").textContent=textoUn+unidad
}

function comensales(){
    n1=parseInt(document.getElementById("receta").value)
    papas = n1*200
    kilospapa = papas / 1000
    huevos = kilospapa * 5
    cebollas = kilospapa * 300

    document.getElementById("CantPapa").value=papas
    document.getElementById("CantHuevo").value=huevos
    document.getElementById("CantCeb").value=cebollas
    
    textoPapa=document.getElementById("papa").textContent
    textoHuevos=document.getElementById("huevo").textContent
    textoCebolla=document.getElementById("cebolla").textContent

    document.getElementById("papa").textContent=textoPapa+papas+" gramos"
    document.getElementById("huevo").textContent=textoHuevos+huevos
    document.getElementById("cebolla").textContent=textoCebolla+cebollas+" gramos"
}

let numeroSecreto = Math.floor(Math.random() * 100);
let intentos = 15;
let historial = [];

function adivina() {
    let num = parseInt(document.getElementById("random").value);

    if (intentos <= 0) {
        alert("Se acabaron los intentos");
        return;
    }

    historial.push(num);
    intentos--;

    if (num === numeroSecreto) {
        alert("¡Ganaste!");
    } else if (num < numeroSecreto) {
        alert("Es mayor");
    } else {
        alert("Es menor");
    }

    document.getElementById("numintentos").textContent = "Intentos: " + intentos;
    document.getElementById("numIngresados").textContent = "Ingresados: " + historial.join(", ");

    if (intentos === 0) {
        document.getElementById("numAdivinar").textContent = "Número era: " + numeroSecreto;
    }
}


function fibonacci() {
    let n = parseInt(document.getElementById("fibo").value);
    let a = 0, b = 1, res = [0];

    for (let i = 1; i < n; i++) {
        res.push(b);
        let temp = a + b;
        a = b;
        b = temp;
    }

    document.getElementById("resFibo").textContent = res.join(", ");
}


function mayor() {
    let a = parseInt(document.getElementById("m1").value);
    let b = parseInt(document.getElementById("m2").value);

    let res = (a > b) ? "Mayor: " + a :
            (b > a) ? "Mayor: " + b :
            "Son iguales";

    document.getElementById("resMayor").textContent = res;
}

function factorial() {
    let n = parseInt(document.getElementById("fact").value);
    let res = 1;

    for (let i = 1; i <= n; i++) {
        res *= i;
    }

    document.getElementById("resFact").textContent = res;
}


function multiplos() {
    let a = parseInt(document.getElementById("r1").value);
    let b = parseInt(document.getElementById("r2").value);

    let res = [];

    for (let i = a; i <= b; i++) {
        if (i % 6 === 0) res.push(i);
    }

    document.getElementById("resMul").textContent = res.join(", ");
}

function arregloParImpar() {
    let arr = [];
    let pares = [];
    let impares = [];

    for (let i = 0; i < 20; i++) {
        let num = Math.floor(Math.random() * 100);
        arr.push(num);

        if (num % 2 === 0) pares.push(num);
        else impares.push(num);
    }

    document.getElementById("arrOriginal").textContent = "Original: " + arr.join(", ");
    document.getElementById("arrPares").textContent = "Pares: " + pares.join(", ");
    document.getElementById("arrImpares").textContent = "Impares: " + impares.join(", ");
}

function eliminarMult3() {
    let arr = [];

    for (let i = 0; i < 10; i++) {
        arr.push(Math.floor(Math.random() * 11) + 10);
    }

    let filtrado = arr.filter(n => n % 3 !== 0);

    document.getElementById("arr11").textContent = "Original: " + arr.join(", ");
    document.getElementById("arrFiltrado11").textContent = "Sin múltiplos de 3: " + filtrado.join(", ");
}

function triangulo() {
    let a = parseFloat(document.getElementById("t1").value);
    let b = parseFloat(document.getElementById("t2").value);
    let c = parseFloat(document.getElementById("t3").value);

    let tipo = (a === b && b === c) ? "Equilátero" :
            (a === b || b === c || a === c) ? "Isósceles" :
            "Escaleno";

    let s = (a + b + c) / 2;
    let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

    document.getElementById("tipoTri").textContent = "Tipo: " + tipo;
    document.getElementById("areaTri").textContent = "Área: " + area;
}

function palabras() {
    let texto = document.getElementById("palabras").value;
    let arr = texto.split(",");

    let longitudes = arr.map(p => p.trim().length);
    let total = longitudes.reduce((a, b) => a + b, 0);

    document.getElementById("arrPal").textContent = "Palabras: " + arr.join(", ");
    document.getElementById("longitudes").textContent = "Longitudes: " + longitudes.join(", ");
    document.getElementById("totalChars").textContent = "Total caracteres: " + total;
}

function invertir() {
    let arr = [];

    for (let i = 0; i < 10; i++) {
        arr.push(Math.floor(Math.random() * 100));
    }

    let manual = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        manual.push(arr[i]);
    }

    let reverse = [...arr].reverse();

    document.getElementById("arr14").textContent = "Original: " + arr.join(", ");
    document.getElementById("manual14").textContent = "Manual: " + manual.join(", ");
    document.getElementById("reverse14").textContent = "Reverse(): " + reverse.join(", ");
}

function calc() {
    let a = parseFloat(document.getElementById("c1").value);
    let b = parseFloat(document.getElementById("c2").value);

    let op = document.querySelector('input[name="op"]:checked').value;
    let res;

    if (op === "suma") res = a + b;
    if (op === "resta") res = a - b;
    if (op === "multi") res = a * b;
    if (op === "div") res = a / b;

    document.getElementById("resCalc").textContent = res;
}