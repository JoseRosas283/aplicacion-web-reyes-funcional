export async function iniciarSesion(email, password) {
    try {
        const response = await fetch('http://localhost:5264/api/Login/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correoElectronico: email,  
                contrasena: password    
            })
        });
        
        if (!response.ok) {
            throw new Error('Credenciales incorrectas');
        }
        
        const data = await response.json();
        
        if (data.usuario && data.usuario.usuarioId) {
            localStorage.setItem('usuarioId', data.usuario.usuarioId);
            localStorage.setItem('usuario', data.usuario.nombreUsuario);
            localStorage.setItem('correo', data.usuario.correoElectronico);
            localStorage.setItem('rol', data.usuario.rol);
            
            Swal.fire({
                title: '¡Bienvenido!',
                text: `Hola ${data.usuario.nombreUsuario}`,
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            }).then(() => {
                window.location.href = '../views/dashboard.html';
            });
        } else {
            Swal.fire({
                title: 'Error',
                text: 'Usuario o contraseña incorrectos',
                icon: 'error',
                timer: 2500,
                showConfirmButton: false
            });
        }
    } catch (error) {
        console.error('Error:', error);
        Swal.fire({
            title: 'Error',
            text: 'Usuario o contraseña incorrectos',
            icon: 'error',
            timer: 2500,
            showConfirmButton: false
        });
    }
}

/* document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch('http://localhost:5264/api/Login/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correoElectronico: email,  
                contrasena: password    
            })
        });
        
        // Verifica si la respuesta es exitosa
        if (!response.ok) {
            throw new Error('Credenciales incorrectas');
        }
        
        const data = await response.json();
        
        // Accede a los datos dentro de 'usuario'
        if (data.usuario && data.usuario.usuarioId) {
            // Guarda la información del usuario en localStorage
            localStorage.setItem('usuarioId', data.usuario.usuarioId);
            localStorage.setItem('usuario', data.usuario.nombreUsuario);
            localStorage.setItem('correo', data.usuario.correoElectronico);
            localStorage.setItem('rol', data.usuario.rol);
            
            alert(`¡Bienvenido ${data.usuario.nombreUsuario}!`);
            
            // Redirige al dashboard
            window.location.href = '../views/dashboard.html';
        } else {
            alert('Error al iniciar sesión. Por favor, intenta de nuevo.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Usuario o contraseña incorrectos');
    }
});
 */




/* document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const response = await fetch('https://api-sandbox-f3ei.onrender.com/auth/login', {  // 'https://api-adivinanza.onrender.com/auth/login'
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (data.access_token) {
        localStorage.setItem('token', data.access_token);
        alert("Inicio de sesión exitoso.");
        window.location.href = '/Prototipo_navegacional_Web/inicio/inicio.html';
    } else {
        alert(data.message);
    }
}); */