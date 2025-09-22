document.addEventListener('DOMContentLoaded', function() {
    const addUserForm = document.getElementById('addUserForm');

    addUserForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (username === '' || password === '') {
            alert('Por favor, completa todos los campos.');
            return;
        }

        // Simula el envío de datos a un servidor
        console.log('Datos del nuevo usuario:');
        console.log('Usuario:', username);
        console.log('Contraseña:', password);
        alert(`Usuario "${username}" agregado exitosamente.`);

        // Limpiar el formulario
        addUserForm.reset();
    });
});