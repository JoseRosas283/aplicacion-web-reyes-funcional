// proveedorUpdateApi.js

// Función para actualizar proveedores
export async function actualizarProveedor(ProveedorId, dto) {
  const response = await fetch(`http://localhost:5264/api/Proveedor/putProveedores/${ProveedorId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dto)
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  return await response.json();
}