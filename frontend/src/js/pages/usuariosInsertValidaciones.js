// usuariosInsertvalidaciones.js

// Validación de nombre y apellidos
export function validarNombreApellido(nombre, apellido_paterno, apellido_materno) {
  const regex = /^[A-Za-záéíóúÁÉÍÓÚñÑ\s]+$/;
  return regex.test(nombre) && regex.test(apellido_paterno) && regex.test(apellido_materno);
}

// Validación de Teléfono 
export function validarTelefono(telefono) {
  const regex = /^(?:\+?(\d{1,3}))?(\(?\d{2,3}\)?[\s\-]?)?\d{3}[\s\-]?\d{4}$/;

  const numeroSinEspacios = telefono.replace(/[\s\-]/g, '');  // Eliminar espacios y guiones
  if (numeroSinEspacios.length < 10 || numeroSinEspacios.length > 15) {
    return false;
  }
  return regex.test(telefono);
}

// Validación de Correo Electrónico
export function validarCorreo(correo) {
  const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return regex.test(correo);
}

// Validación de Contraseña
export function validarContrasena(contrasena) {
  // Mínimo 8 caracteres, al menos una letra y un número
  if (contrasena.length < 8) {
    return false;
  }
  
  const tieneLetra = /[a-zA-Z]/.test(contrasena);
  const tieneNumero = /\d/.test(contrasena);
  
  return tieneLetra && tieneNumero;
}

// Validación de Rol
export function validarRol(rol) {
  const rolesValidos = ['Administrador', 'Empleado'];
  return rolesValidos.includes(rol) && rol.trim() !== '';
}

// Validación de inputs (Campos de entrada)
export function manejarInput(event) {
  const input = event.target;
  const errorMessage = document.getElementById(`error-${input.id}`);

  if (input.id === 'nombre' || input.id === 'apellidoPaterno' || input.id === 'apellidoMaterno') {
    if (!validarNombreApellido(input.value, input.value, input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "Solo se permite texto";
      errorMessage.style.visibility = 'visible';  
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';  
    }
  } 
  else if (input.id === 'correo') {
    if (!validarCorreo(input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "Correo electrónico inválido";
      errorMessage.style.visibility = 'visible';
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';
    }
  }
  else if (input.id === 'telefono') {
    if (!validarTelefono(input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "Número de teléfono inválido";
      errorMessage.style.visibility = 'visible';
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';
    }
  }
  else if (input.id === 'contrasena') {
    if (!validarContrasena(input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "La contraseña debe tener al menos 8 caracteres, una letra y un número";
      errorMessage.style.visibility = 'visible';
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';
    }
  }
  else if (input.id === 'rol') {
    if (!validarRol(input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "Debe seleccionar un rol válido";
      errorMessage.style.visibility = 'visible';
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';
    }
  }

  if (input.value.trim() === '') {
    input.classList.remove('invalid');
    errorMessage.style.visibility = 'hidden';
  }
}