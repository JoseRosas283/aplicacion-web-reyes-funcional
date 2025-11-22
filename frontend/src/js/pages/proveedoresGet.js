import { obtenerProveedores } from "../api/proveedoresGetApi.js";

// Inicializa la tabla al cargar
document.addEventListener("DOMContentLoaded", ConsultaProveedores);

export async function ConsultaProveedores() {
  try {
    const data = await obtenerProveedores();
    console.log("Datos de proveedores:", data);
    const tableBody = document.querySelector("#tablaProveedores tbody");

    // Limpia el tbody antes de volver a llenarlo
    tableBody.innerHTML = "";

    // Crea una fila por cada proveedor
    data.forEach((proveedor) => {
      agregarFilaProveedor(proveedor);
    });

    return data;
  } catch (error) {
    console.error("Error al consultar proveedores:", error.message);
    return [];
  }
}

// 👉 Función para agregar fila nueva en tiempo real
export function agregarFilaProveedor(proveedor) {
  const tableBody = document.querySelector("#tablaProveedores tbody");

  const row = document.createElement("tr");
  row.dataset.id = proveedor.proveedorId;

  // Crear celdas
  const nombreCell = document.createElement("td");
  nombreCell.textContent = proveedor.nombreProveedor;

  const apellidoPaternoCell = document.createElement("td");
  apellidoPaternoCell.textContent = proveedor.apellidoPaterno;

  const apellidoMaternoCell = document.createElement("td");
  apellidoMaternoCell.textContent = proveedor.apellidoMaterno;

  const telefonoCell = document.createElement("td");
  telefonoCell.textContent = proveedor.telefono;

  const rfcCell = document.createElement("td");
  rfcCell.textContent = proveedor.rfc;

  // Celda de operaciones
  const operacionesCell = document.createElement("td");
  operacionesCell.classList.add("td-operaciones");
  operacionesCell.innerHTML = `
    <div class="btn-contenedor">
      <button class="btn-editar" type="button"
        data-id="${proveedor.proveedorId}"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasActualizarProveedor"
        aria-controls="offcanvasActualizarProveedor">
        <i class="bx bx-edit"></i>
      </button>

       <button  data-id="${proveedor.proveedorId}"class="btn-eliminar"><i class="bx bx-trash"></i></button>
    </div>
  `;

  // Agregar las celdas a la fila
  row.appendChild(nombreCell);
  row.appendChild(apellidoPaternoCell);
  row.appendChild(apellidoMaternoCell);
  row.appendChild(telefonoCell);
  row.appendChild(rfcCell);
  row.appendChild(operacionesCell);

  // Agregar fila al tbody
  tableBody.appendChild(row);
}
