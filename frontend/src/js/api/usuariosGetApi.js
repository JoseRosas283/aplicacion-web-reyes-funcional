// Función para obtener usuarios
export async function obtenerUsuarios() {
  const response = await fetch("http://localhost:5264/api/Usuario", {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  return await response.json(); // Devuelve el array de usuarios
}