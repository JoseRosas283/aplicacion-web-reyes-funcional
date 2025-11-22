import { obtenerUsuarios } from "../api/usuariosGetApi.js";

// Inicializa la tabla al cargar
document.addEventListener("DOMContentLoaded", ConsultaUsuarios);

export async function ConsultaUsuarios() {
  try {
    const data = await obtenerUsuarios();
    console.log("Datos recibidos:", data);
    const tableBody = document.querySelector("#tablaUsuarios tbody");

    // Limpia el tbody antes de volver a llenarlo
    tableBody.innerHTML = "";

    // Crea una fila por cada usuario
    data.forEach((usuario) => {
      agregarFilaUsuario(usuario);
    });

    return data;
  } catch (error) {
    console.error("Error al consultar usuarios:", error.message);
    return [];
  }
}

// 👉Función para agregar una fila nueva en tiempo real
export function agregarFilaUsuario(usuario) {
  const tableBody = document.querySelector("#tablaUsuarios tbody");

  const row = document.createElement("tr");
  row.dataset.id = usuario.usuarioId;

  // Crear celdas de datos
  const nombreCell = document.createElement("td");
  nombreCell.textContent = usuario.nombreUsuario;

  const apellidoPaternoCell = document.createElement("td");
  apellidoPaternoCell.textContent = usuario.apellidoPaterno;

  const apellidoMaternoCell = document.createElement("td");
  apellidoMaternoCell.textContent = usuario.apellidoMaterno;

  const telefonoCell = document.createElement("td");
  telefonoCell.textContent = usuario.telefono;

  const correoCell = document.createElement("td");
  correoCell.textContent = usuario.correoElectronico;

  const rolCell = document.createElement("td");
  rolCell.textContent = usuario.rol;

  // Crear celda de operaciones
  const operacionesCell = document.createElement("td");
  operacionesCell.classList.add("td-operaciones");
  operacionesCell.innerHTML = `
    <div class="btn-contenedor">
      <button class="btn-editar" type="button"
        data-id="${usuario.usuarioId}"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasActualizarUsuario"
        aria-controls="offcanvasActualizarUsuario">
        <i class="bx bx-edit"></i>
      </button>
      <button data-id="${usuario.usuarioId}" class="btn-eliminar"><i class="bx bx-trash"></i></button>
    </div>
  `;

  // Agregar todas las celdas a la fila
  row.appendChild(nombreCell);
  row.appendChild(apellidoPaternoCell);
  row.appendChild(apellidoMaternoCell);
  row.appendChild(telefonoCell);
  row.appendChild(correoCell);
  row.appendChild(rolCell);
  row.appendChild(operacionesCell);

  // Agregar la fila al tbody
  tableBody.appendChild(row);
}