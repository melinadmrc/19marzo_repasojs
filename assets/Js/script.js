// variables  1
const nombre = document.getElementById("nombre");
const btnSaludar = document.getElementById("btnSaludar");
const mensajeSaludo = document.getElementById("mensajeSaludo");

// variables  2
const cajaLuz = document.getElementById("cajaLuz");
const btnLuz = document.getElementById("btnLuz");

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

// 3. 