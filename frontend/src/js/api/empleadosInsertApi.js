//Función para crear empleados 
export async function crearEmpleado(dto) {
  const response = await fetch("http://localhost:5264/api/Empleado", {
    method: "POST",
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
