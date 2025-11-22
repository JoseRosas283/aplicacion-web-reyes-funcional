// proveedorupdvalidaciones.js

// Validación de nombre y apellidos
export function validarNombreApellido(nombre, apellido_paterno, apellido_materno) {
  const regex = /^[A-Za-záéíóúÁÉÍÓÚñÑ\s]+$/;
  return regex.test(nombre) && regex.test(apellido_paterno) && regex.test(apellido_materno);
}

// Validación de teléfono
export function validarTelefono(telefono) {
  const regex = /^(?:\+?(\d{1,3}))?(\(?\d{2,3}\)?[\s\-]?)?\d{3}[\s\-]?\d{4}$/;

  const numeroSinEspacios = telefono.replace(/[\s\-]/g, '');
  if (numeroSinEspacios.length < 10 || numeroSinEspacios.length > 15) {
    return false;
  }
  return regex.test(telefono);
}

// Validación de RFC
export function validarRFC(rfc) {
  rfc = rfc.trim().toUpperCase();

  if (rfc.length < 12 || rfc.length > 13) {
    console.log("La longitud del RFC no es válida.");
    return false;
  }

  const regexRFC = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/;
  if (!regexRFC.test(rfc)) {
    console.log("El formato del RFC no es válido.");
    return false;
  }

  console.log("RFC válido.");
  return true;
}

// Validación de inputs (Campos de entrada)
export function manejarInput(event) {
  const input = event.target;
  const errorMessage = document.getElementById(`error-${input.id}`);

  if (input.id === 'actualizarProvNombre' || input.id === 'actualizarProvApellidoPaterno' || input.id === 'actualizarProvApellidoMaterno') {
    if (!validarNombreApellido(input.value, input.value, input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "Solo se permite texto";
      errorMessage.style.visibility = 'visible';
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';
    }
  } else if (input.id === 'actualizarProvRfc') {
    if (!validarRFC(input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "RFC inválido";
      errorMessage.style.visibility = 'visible';
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';
    }
  } else if (input.id === 'actualizarProvTelefono') {
    if (!validarTelefono(input.value)) {
      input.classList.add('invalid');
      errorMessage.textContent = "Número de teléfono inválido";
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