// Función para actualizar usuarios
export async function actualizarUsuario(usuarioId, dto) {  // ⬅️ MINÚSCULA
  const response = await fetch(`http://localhost:5264/api/Usuario/putUsuarios/${usuarioId}`, {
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