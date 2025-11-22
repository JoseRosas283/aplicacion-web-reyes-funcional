import { iniciarSesion } from '../api/loginApi.js';

// Validación de email
function validateEmail(email) {
  if (!email || email.trim() === '') {
    return { isValid: false, message: "Debe ingresar su correo electrónico" };
  }

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  
  if (!emailRegex.test(email)) {
    return { isValid: false, message: "El formato del correo electrónico no es válido" };
  }

  return { isValid: true };
}

// Validación de contraseña
function validatePassword(password) {
  if (!password || password.trim() === '') {
    return { isValid: false, message: "Debe ingresar su contraseña" };
  }

  if (password.length < 8) {
    return { isValid: false, message: "La contraseña debe tener al menos 8 caracteres" };
  }

  return { isValid: true };
}

// Manejo de input en tiempo real
function manejarInput(event) {
  const input = event.target;
  const errorMessage = document.getElementById(`error-${input.id}`);

  if (input.id === 'email') {
    const validation = validateEmail(input.value);
    if (!validation.isValid) {
      input.classList.add('invalid');
      errorMessage.textContent = validation.message;
      errorMessage.style.visibility = 'visible';
    } else {
      input.classList.remove('invalid');
      errorMessage.style.visibility = 'hidden';
    }
  } else if (input.id === 'password') {
    const validation = validatePassword(input.value);
    if (!validation.isValid) {
      input.classList.add('invalid');
      errorMessage.textContent = validation.message;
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

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("login-form");
  
  const inputs = formulario.querySelectorAll("input");
  inputs.forEach(input => {
    input.addEventListener("input", manejarInput);
  });

  formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validar formatos
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);
    
    let formularioValido = true;
    
    if (!emailValidation.isValid) {
      const emailInput = document.getElementById('email');
      const errorEmail = document.getElementById('error-email');
      emailInput.classList.add('invalid');
      errorEmail.textContent = emailValidation.message;
      errorEmail.style.visibility = 'visible';
      formularioValido = false;
    }
    
    if (!passwordValidation.isValid) {
      const passwordInput = document.getElementById('password');
      const errorPassword = document.getElementById('error-password');
      passwordInput.classList.add('invalid');
      errorPassword.textContent = passwordValidation.message;
      errorPassword.style.visibility = 'visible';
      formularioValido = false;
    }
    
    if (!formularioValido) {
      return;
    }
    
    // Limpiar clases de error antes de enviar
    document.getElementById('email').classList.remove('invalid');
    document.getElementById('password').classList.remove('invalid');
    
    // Llamar al API
    await iniciarSesion(email, password);
  });
});


/* document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();  // Prevenir el envío del formulario mientras validamos

    // Obtener valores de los campos
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Validar correo electrónico
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, ingresa un correo electrónico válido.");
        return;  // Detener la ejecución si la validación falla
    }

    // Validar contraseña (al menos 6 caracteres)
    if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres.");
        return;  // Detener la ejecución si la validación falla
    }

});
 */