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
const password = document.getElementById("password");
const btnValidar = document.getElementById("btnValidar");
const mensajePassword = document.getElementById("mensajePassword");

// variables  8
const producto = document.getElementById("producto");
const btnAnadir = document.getElementById("btnAnadir");
const listaCompra = document.getElementById("listaCompra");

// variables  9
const textoEspejo = document.getElementById("textoEspejo");
const resultadoEspejo = document.getElementById("resultadoEspejo");

// variables  10
const miFormulario = document.getElementById("miFormulario");
const campo1 = document.getElementById("campo1");
const campo2 = document.getElementById("campo2");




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
btnImagen.addEventListener("click", function () {
  imagen.style.display = imagen.style.display === "none" ? "block" : "none";
});

// 7. Validar password
btnValidar.addEventListener("click", function () {

  const esValida = password.value.length >= 8;

  mensajePassword.textContent = esValida ? "¡Perfecto!" : "¡Demasiado corta!";
  mensajePassword.style.color = esValida ? "green" : "red";
});

// 8. Lista de la compra
btnAnadir.addEventListener("click", function () {
  const nuevoLi = document.createElement("li");
  nuevoLi.textContent = producto.value;
  listaCompra.appendChild(nuevoLi);
  producto.value = "";
});

// 9. Espejo del texto
textoEspejo.addEventListener("input", function () {
  resultadoEspejo.textContent = textoEspejo.value;
});
console.log ("Funcionaaaaaaa espejito")


// 10.  Alerta de formulario
miFormulario.addEventListener("submit", function (event) {

  if (campo1.value === "" || campo2.value === "") {
    event.preventDefault();
    alert("¡Rellena todo!");
  }

});
console.log ("Funcionaaaaaaa rellena")

