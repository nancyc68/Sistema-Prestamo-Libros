document.addEventListener('DOMContentLoaded', function() {
    const addBookForm = document.getElementById('addBookForm');

    addBookForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const title = document.getElementById('title').value.trim();
        const state = document.getElementById('state').value;

        if (title === '') {
            alert('Por favor, ingresa el título del libro.');
            return;
        }

        // Simula el envío de datos a un servidor
        console.log('Datos del nuevo libro:');
        console.log('Título:', title);
        console.log('Estado:', state);
        alert(`Libro "${title}" agregado exitosamente.`);

        // Limpiar el formulario
        addBookForm.reset();
    });
});