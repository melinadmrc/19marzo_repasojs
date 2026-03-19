// variables  1
const nombre = document.getElementById("nombre");
const btnSaludar = document.getElementById("btnSaludar");
const mensajeSaludo = document.getElementById("mensajeSaludo");

// variables  2
const cajaLuz = document.getElementById("cajaLuz");
const btnLuz = document.getElementById("btnLuz");

// variables  3
const textoGrande = document.getElementById("textoGrande");
const btnAumentar = document.getElementById("btnAumentar");
const btnDisminuir = document.getElementById("btnDisminuir");

// variables  4
const contador = document.getElementById("contador");
const btnContador = document.getElementById("btnContador");




// 1. Saludo personalizado
btnSaludar.addEventListener("click", ()=> {
  mensajeSaludo.textContent = "¡Hola, " + nombre.value + "!";
});
console.log ("Funcionaaaaaaa 1")

// 2. Interruptor
let encendida = false;

btnLuz.addEventListener("click", ()=> {
  if (encendida === false) {
    cajaLuz.style.backgroundColor = "yellow";
    encendida = true;
  } else {
    cajaLuz.style.backgroundColor = "gray";
    encendida = false;
  }
});
console.log ("Funcionaaaaaaa 2")

// 3. que grande
let tamañoTexto = 16;

btnAumentar.addEventListener("click", function () {
  tamañoTexto = tamañoTexto + 2;
  textoGrande.style.fontSize = tamañoTexto + "px";
});

btnDisminuir.addEventListener("click", function () {
  tamañoTexto = tamañoTexto - 2;
  textoGrande.style.fontSize = tamañoTexto + "px";
});
console.log ("Funcionaaaaaaa 3")

// 4. Contador de clicks
let numero = 0;

btnContador.addEventListener("click", function () {
  numero = numero + 1;
  contador.innerText = numero;
});
console.log ("Funcionaaaaaaa 4")
