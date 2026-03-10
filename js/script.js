let carrito = 0;

function cambiarTexto() {
  document.getElementById("descripcion").innerHTML = "¡Ahora estás viendo nuestras ofertas!";
}

function toggleModo() {
  const body = document.body;
  const btn = document.getElementById("btnModo");

  if (body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode");
    btn.textContent = "Modo oscuro";
  } else {
    body.classList.add("dark-mode");
    btn.textContent = "Modo claro";
  }
}

function agregarCarrito(nombreProducto) {
  carrito++;

  document.getElementById("mensajeCarrito").innerHTML =
    "<strong>" + nombreProducto + "</strong> fue agregado.<br>" +
    "Total de productos en el carrito: <strong>" + carrito + "</strong>";

  const modal = new bootstrap.Modal(document.getElementById("modalCarrito"));
  modal.show();
}

function enviarFormulario() {
  const nombre    = document.getElementById("nombre").value.trim();
  const apellidos = document.getElementById("apellidos").value.trim();
  const edad      = document.getElementById("edad").value.trim();
  const genero    = document.getElementById("genero").value;
  const direccion = document.getElementById("direccion").value.trim();
  const telefono  = document.getElementById("telefono").value.trim();
  const correo    = document.getElementById("correo").value.trim();

  const campos = ["Nombre","Apellidos","Edad","Genero","Direccion","Telefono","Correo"];
  campos.forEach(function(c) {
    document.getElementById("err" + c).textContent = "";
  });

  const regexNombre    = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,50}$/;
  const regexEdad      = /^(1[0-9]|[2-9][0-9]|100)$/;
  const regexDireccion = /^[a-zA-Z0-9\s#\-\.]{5,100}$/;
  const regexTelefono  = /^[0-9]{7,10}$/;
  const regexCorreo    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let hayError = false;

  if (!regexNombre.test(nombre)) {
    document.getElementById("errNombre").textContent = "Nombre invalido.";
    hayError = true;
  }

  if (!regexNombre.test(apellidos)) {
    document.getElementById("errApellidos").textContent = "Apellidos invalidos.";
    hayError = true;
  }

  if (!regexEdad.test(edad)) {
    document.getElementById("errEdad").textContent = "Edad invalida.";
    hayError = true;
  }

  if (genero === "") {
    document.getElementById("errGenero").textContent = "Por favor selecciona un genero.";
    hayError = true;
  }

  if (!regexDireccion.test(direccion)) {
    document.getElementById("errDireccion").textContent = "Dirección invalida (mínimo 5 caracteres).";
    hayError = true;
  }

  if (!regexTelefono.test(telefono)) {
    document.getElementById("errTelefono").textContent = "Telefono invalido: solo numeros.";
    hayError = true;
  }

  if (!regexCorreo.test(correo)) {
    document.getElementById("errCorreo").textContent = "Correo electrónico invalido.";
    hayError = true;
  }

  if (hayError) {
    return;
  }

  document.getElementById("resumenFormulario").innerHTML =
    "<strong>Nombre:</strong> " + nombre + "<br>" +
    "<strong>Apellidos:</strong> " + apellidos + "<br>" +
    "<strong>Edad:</strong> " + edad + "<br>" +
    "<strong>Género:</strong> " + genero + "<br>" +
    "<strong>Dirección:</strong> " + direccion + "<br>" +
    "<strong>Teléfono:</strong> " + telefono + "<br>" +
    "<strong>Correo:</strong> " + correo;

  const modal = new bootstrap.Modal(document.getElementById("modalFormulario"));
  modal.show();
}