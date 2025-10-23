// 1. Cambiar contenido dinámicamente
document.getElementById("btnCambiarTexto").onclick = function() {
  document.getElementById("parrafo1").textContent = "Texto cambiado con JavaScript";
};

// 2. Agregar elementos a una lista
document.getElementById("btnAgregar").addEventListener("click", function() {
  const input = document.getElementById("inputLista");
  const texto = input.value.trim();
  if (texto !== "") {
    const li = document.createElement("li");
    li.textContent = texto;
    document.getElementById("lista").appendChild(li);
    input.value = "";
  }
});

// 3. Mostrar/Ocultar contenido
document.getElementById("btnMostrarOcultar").addEventListener("click", function() {
  const bloque = document.getElementById("bloque");
  bloque.classList.toggle("oculto");
});

// 4. Cambiar estilos con JavaScript
const colores = ["red", "green", "blue"];
let indiceColor = 0;
document.getElementById("btnColor").addEventListener("click", function() {
  const p = document.getElementById("colorido");
  p.style.color = colores[indiceColor];
  indiceColor = (indiceColor + 1) % colores.length;
});

// 5. Contador de clics
let contador = 0;
document.getElementById("btnContador").addEventListener("click", function() {
  contador++;
  document.getElementById("contador").textContent = contador;
});

// 6. Formulario básico con validación
document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const mensaje = document.getElementById("mensaje");
  
  if (nombre === "") {
    mensaje.textContent = "Error: el campo no puede estar vacío.";
    mensaje.className = "error";
  } else {
    mensaje.textContent = "Formulario enviado correctamente.";
    mensaje.className = "exito";
  }
});
