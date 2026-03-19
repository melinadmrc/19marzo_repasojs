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

// variables  5
const btnRojo = document.getElementById("btnRojo");
const btnVerde = document.getElementById("btnVerde");
const btnAzul = document.getElementById("btnAzul");

// variables  6
const imagen = document.getElementById("imagen");
const btnImagen = document.getElementById("btnImagen");

// variables  7





// 1. Saludo personalizado
btnSaludar.addEventListener("click", ()=> {
  mensajeSaludo.textContent = "¡Hola, " + nombre.value + "!";
});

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

// 4. Contador de clicks
let numero = 0;

btnContador.addEventListener("click", function () {
  numero = numero + 1;
  contador.innerText = numero;
});

// 5. Camelón
btnRojo.addEventListener("click", function () {
  document.body.style.backgroundColor = "red";
});

btnVerde.addEventListener("click", function () {
  document.body.style.backgroundColor = "green";
});

btnAzul.addEventListener("click", function () {
  document.body.style.backgroundColor = "blue";
});


// 6. Desaparece y reaparece
let visible = true;

btnImagen.addEventListener("click", function () {
  if (visible === true) {
    imagen.style.display = "none";
    visible = false;
  } else {
    imagen.style.display = "block";
    visible = true;
  }
});
console.log ("Funcionaaaaaaa 6")


// 7. 

