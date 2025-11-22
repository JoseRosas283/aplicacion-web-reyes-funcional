// usuariosActions.js
import { actualizarUsuario } from "../api/usuarioUpdateApi.js";
import { ConsultaUsuarios } from "./usuariosGet.js";
import { manejarInput } from "./usuariosUpdateValidaciones.js";

document.addEventListener("DOMContentLoaded", () => {
  const tablaBody = document.querySelector("#tablaUsuarios tbody");
  const formActualizar = document.getElementById("formActualizarUsuario");

  // 👉 Aplica manejarInput a cada campo del formulario de actualización
  formActualizar.querySelectorAll("input, select").forEach(input => {
    input.addEventListener("input", manejarInput);
    input.addEventListener("change", manejarInput); // Para el select
  });

  // Función para capitalizar nombres y apellidos
  function capitalizar(texto) {
    return texto
      .toLowerCase()
      .replace(/\b\w/g, c => c.toUpperCase());
  }

  // Evento para abrir el offcanvas y llenar el formulario
  document.addEventListener("click", async (e) => {
    if (e.target.closest(".btn-editar")) {
      const btn = e.target.closest(".btn-editar");
      const usuarioId = btn.dataset.id;

      const usuarios = await ConsultaUsuarios();
      const usuario = usuarios.find(usr => String(usr.usuarioId) === String(usuarioId));

      formActualizar.dataset.id = usuarioId;

      // Llenar el formulario con los datos del usuario
      document.getElementById("actualizarNombre").value = usuario.nombreUsuario;
      document.getElementById("actualizarApellidoPaterno").value = usuario.apellidoPaterno;
      document.getElementById("actualizarApellidoMaterno").value = usuario.apellidoMaterno;
      document.getElementById("actualizarTelefono").value = usuario.telefono;
      document.getElementById("actualizarCorreo").value = usuario.correoElectronico;
      document.getElementById("actualizarContrasena").value = ""; // Dejar vacío
      document.getElementById("actualizarRol").value = usuario.rol;

      const offcanvas = bootstrap.Offcanvas.getOrCreateInstance("#offcanvasActualizarUsuario");
      offcanvas.show();
    }
  });

  // Evento submit con validación
  formActualizar.addEventListener("submit", async (e) => {
    e.preventDefault();
    const usuarioId = formActualizar.dataset.id;

    const inputs = formActualizar.querySelectorAll("input, select");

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
        text: 'No puedes actualizar los datos ya que hay errores en el formulario.',
        icon: 'error',
        timer: 2500,
        showConfirmButton: false
      });
      return;
    }

    // 2. Leer valores del formulario
    const nombre = document.getElementById("actualizarNombre").value.trim();
    const apellidoPaterno = document.getElementById("actualizarApellidoPaterno").value.trim();
    const apellidoMaterno = document.getElementById("actualizarApellidoMaterno").value.trim();
    const telefono = document.getElementById("actualizarTelefono").value.trim();
    const correo = document.getElementById("actualizarCorreo").value.trim();
    const contrasena = document.getElementById("actualizarContrasena").value.trim();
    const rol = document.getElementById("actualizarRol").value;

    // 3. Armar el DTO con normalización (⚠️ Con mayúsculas iniciales)
    const dto = {
      NombreUsuario: capitalizar(nombre),
      ApellidoPaterno: capitalizar(apellidoPaterno),
      ApellidoMaterno: capitalizar(apellidoMaterno),
      Telefono: telefono,
      CorreoElectronico: correo.toLowerCase(),
      Rol: rol
    };

    // 4. Solo incluir contraseña si se escribió algo
    if (contrasena !== '') {
      dto.Contrasena = contrasena;
    }

    try {
      console.log("🔍 Usuario ID:", usuarioId);
      console.log("📦 DTO enviado:", dto);
      
      await actualizarUsuario(usuarioId, dto);

      Swal.fire({
        title: '¡Usuario actualizado!',
        text: 'El usuario ha sido actualizado correctamente.',
        icon: 'success',
        timer: 2500,
        showConfirmButton: false,
      });

      formActualizar.reset();

      // 🔄 Actualizar la fila en la tabla directamente
      const row = tablaBody.querySelector(`tr[data-id="${usuarioId}"]`);
      if (row) {
        const cells = row.querySelectorAll("td");
        cells[0].textContent = dto.NombreUsuario;
        cells[1].textContent = dto.ApellidoPaterno;
        cells[2].textContent = dto.ApellidoMaterno;
        cells[3].textContent = dto.Telefono;
        cells[4].textContent = dto.CorreoElectronico;
        cells[5].textContent = dto.Rol;
      }

      // Cerrar el offcanvas
      const offcanvas = bootstrap.Offcanvas.getOrCreateInstance("#offcanvasActualizarUsuario");
      offcanvas.hide();

    } catch (error) {
      console.error("❌ Error al actualizar:", error.message);
      Swal.fire({
        title: 'Error',
        text: 'No se pudo actualizar el usuario: ' + error.message,
        icon: 'error'
      });
    }
  });
});