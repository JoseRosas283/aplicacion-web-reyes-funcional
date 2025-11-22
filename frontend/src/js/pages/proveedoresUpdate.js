// proveedorUpdate.js
import { actualizarProveedor } from "../api/proveedoresUpdateApi.js";
import { ConsultaProveedores } from "./proveedoresGet.js";
import { manejarInput } from "./proveedoresUpdateValidaciones.js";

document.addEventListener("DOMContentLoaded", () => {
  const tablaBody = document.querySelector("#tablaProveedores tbody");
  const formActualizar = document.getElementById("formActualizarProveedor");

  // 👉 Aplica manejarInput a cada campo del formulario de actualización
  formActualizar.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", manejarInput);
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
      const proveedorId = btn.dataset.id;

      const proveedores = await ConsultaProveedores();
      const proveedor = proveedores.find(prov => String(prov.proveedorId) === String(proveedorId));

      formActualizar.dataset.id = proveedorId;

      // Llenar el formulario con los datos del proveedor
      document.getElementById("actualizarProvNombre").value = proveedor.nombreProveedor;
      document.getElementById("actualizarProvApellidoPaterno").value = proveedor.apellidoPaterno;
      document.getElementById("actualizarProvApellidoMaterno").value = proveedor.apellidoMaterno;
      document.getElementById("actualizarProvTelefono").value = proveedor.telefono;
      document.getElementById("actualizarProvRfc").value = proveedor.rfc;

      const offcanvas = bootstrap.Offcanvas.getOrCreateInstance("#offcanvasActualizarProveedor");
      offcanvas.show();
    }
  });

  // Evento submit con validación
  formActualizar.addEventListener("submit", async (e) => {
    e.preventDefault();
    const proveedorId = formActualizar.dataset.id;

    const inputs = formActualizar.querySelectorAll("input");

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
    const nombre = document.getElementById("actualizarProvNombre").value.trim();
    const apellidoPaterno = document.getElementById("actualizarProvApellidoPaterno").value.trim();
    const apellidoMaterno = document.getElementById("actualizarProvApellidoMaterno").value.trim();
    const telefono = document.getElementById("actualizarProvTelefono").value.trim();
    const rfc = document.getElementById("actualizarProvRfc").value.trim();

    // 3. Armar el DTO con normalización
    const dto = {
      nombreProveedor: capitalizar(nombre),
      apellidoPaterno: capitalizar(apellidoPaterno),
      apellidoMaterno: capitalizar(apellidoMaterno),
      telefono: telefono,
      rfc: rfc.toUpperCase()
    };

    try {
      await actualizarProveedor(proveedorId, dto);

      Swal.fire({
        title: '¡Proveedor actualizado!',
        text: 'El proveedor ha sido actualizado correctamente.',
        icon: 'success',
        timer: 2500,
        showConfirmButton: false,
      });

      formActualizar.reset();

      // 🔄 Actualizar la fila en la tabla directamente
      const row = tablaBody.querySelector(`tr[data-id="${proveedorId}"]`);
      if (row) {
        const cells = row.querySelectorAll("td");
        cells[0].textContent = dto.nombreProveedor;
        cells[1].textContent = dto.apellidoPaterno;
        cells[2].textContent = dto.apellidoMaterno;
        cells[3].textContent = dto.telefono;
        cells[4].textContent = dto.rfc;
      }

      // Cerrar el offcanvas
      const offcanvas = bootstrap.Offcanvas.getOrCreateInstance("#offcanvasActualizarProveedor");
      offcanvas.hide();

    } catch (error) {
      console.error("Error al actualizar:", error.message);
      Swal.fire({
        title: 'Error',
        text: 'No se pudo actualizar el proveedor.',
        icon: 'error'
      });
    }
  });
});