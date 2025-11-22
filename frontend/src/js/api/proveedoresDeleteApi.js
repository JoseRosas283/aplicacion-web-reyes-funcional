export async function eliminarProveedor(proveedorId) {
  try {
    const response = await fetch(`http://localhost:5264/api/Proveedor/deleteProveedores/${proveedorId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Error ${response.status}: ${error}`);
    }
    // Si tu API devuelve un mensaje de confirmación
    const resultado = await response.text();
    console.log("Proveedor eliminado:", resultado);

    return true; // Devuelve true si se eliminó correctamente
  } catch (error) {
    console.error("Error al eliminar proveedor:", error.message);
    return false; // Devuelve false si hubo error
  }
}
