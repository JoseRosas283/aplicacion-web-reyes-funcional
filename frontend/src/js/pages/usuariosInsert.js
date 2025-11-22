import { crearUsuario } from "../api/usuariosInsertApi.js";
import { manejarInput } from "../pages/usuariosInsertValidaciones.js";
import { agregarFilaUsuario } from "../pages/usuariosGet.js";
import { ConsultaUsuarios } from "../pages/usuariosGet.js";

// Inicialización del evento
document.addEventListener("DOMContentLoaded", inicializarEventos);

// Inicializa por completo los eventos
function inicializarEventos() {
  let formulario = document.getElementById("formAgregarUsuario");
  formulario.addEventListener("submit", manejarSubmitUsuario);

  const inputs = formulario.querySelectorAll("input, select");
  inputs.forEach(input => {
    input.addEventListener("input", manejarInput);
    input.addEventListener("change", manejarInput); // Para el select
  });
}

// Función para capitalizar nombres y apellidos
/* function capitalizar(texto) {
  return texto
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());
} */

function capitalizar(texto) {
  return texto

    .toLowerCase()
    .split(/\s+/) // separa por espacios
    .map(palabra => {
      // si la palabra no está vacía, capitaliza la primera letra
      return palabra.charAt(0).toUpperCase() + palabra.slice(1);
    })
    .join(" ");
}

// Función separada con la lógica
async function manejarSubmitUsuario(event) {
  event.preventDefault();

  const formulario = event.target;
  const inputs = formulario.querySelectorAll("input, select");

  // 1. Validar si algún input tiene la clase invalid
  let formularioValido = true;
  inputs.forEach(input => {
    if (input.classList.contains("invalid")) {
      formularioValido = false;
    }
  });

  if (!formularioValido) {
    Swal.fire({
      title: 'Error',
      text: 'No puedes enviar los datos ya que hay errores en el formulario.',
      icon: 'error',
      timer: 2500,
      showConfirmButton: false
    });
    return;
  }

  // 2. Leer valores del formulario
  const nombre = document.getElementById("nombre").value.trim();
  const apellidoPaterno = document.getElementById("apellidoPaterno").value.trim();
  const apellidoMaterno = document.getElementById("apellidoMaterno").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();
  const rol = document.getElementById("rol").value;

  // 3. Armar el DTO con normalización
  const dto = {
    NombreUsuario: capitalizar(nombre),
    ApellidoPaterno: capitalizar(apellidoPaterno),
    ApellidoMaterno: capitalizar(apellidoMaterno),
    Telefono: telefono,
    CorreoElectronico: correo.toLowerCase(),
    Contrasena: contrasena,
    Rol: rol
  };

  // 4. Enviar al backend
  try {
    console.log("DTO listo:", dto);
    const nuevoUsuario = await crearUsuario(dto);

    Swal.fire({
      title: '¡Usuario agregado!',
      text: 'El usuario ha sido agregado correctamente.',
      icon: 'success',
      timer: 2500,
      showConfirmButton: false,
    });

    // 5. Agregar el nuevo usuario a la tabla en tiempo real
    agregarFilaUsuario(nuevoUsuario);

    // 6. Limpiar formulario
    formulario.reset();

    // 7. Cerrar offcanvas
    const offcanvas = bootstrap.Offcanvas.getInstance(
      document.getElementById("offcanvasAgregarUsuario")
    );
    offcanvas.hide();
    await ConsultaUsuarios();

  } catch (error) {
    Swal.fire({
      title: 'Error',
      text: 'Error al agregar usuario: ' + error.message,
      icon: 'error',
      timer: 2500,
      showConfirmButton: false
    });
  }
}