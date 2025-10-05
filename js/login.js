document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', function (event) {
        // Evita que el formulario se envíe de forma predeterminada
        event.preventDefault();

        // Obtenemos los valores de los campos
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Funcion para validar los campos y push a usuarios
        auth()


        // Si los campos no están vacíos, puedes procesar la información
        // console.log('Usuario:', username);
        // console.log('Contraseña:', password);
        // alert('Datos enviados. En una aplicación real, se verificarían con el servidor.');

        // En un proyecto real, aquí enviarías los datos a un servidor
        // para verificar las credenciales.


        function auth() {

            // Validación básica
            if (username.trim() === '' || password.trim() === '') {
                alert('Por favor, ingresa tu usuario y contraseña.');
                return;
            } else {
                window.location.href = 'usuarios.html'
            }
        }
    });
});



