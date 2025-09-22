document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const userTableBody = document.getElementById('userTable').querySelector('tbody');

    // Datos de usuarios de ejemplo. En un proyecto real, estos datos vendrían de una base de datos.
    const users = [
        { id: 1, name: 'Ana López' },
        { id: 2, name: 'Carlos Torres' },
        { id: 3, name: 'Sofía García' },
        { id: 4, name: 'Juan Pérez' }
    ];

    // Función para renderizar la tabla
    function renderTable(data) {
        userTableBody.innerHTML = ''; // Limpiar la tabla antes de renderizar
        data.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>
                    <button class="action-btn revoke-btn" data-id="${user.id}">Revocar usuario</button>
                </td>
            `;
            userTableBody.appendChild(row);
        });
    }

    // Función para manejar la búsqueda
    searchInput.addEventListener('keyup', function() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredUsers = users.filter(user => 
            user.name.toLowerCase().includes(searchTerm) || 
            String(user.id).includes(searchTerm)
        );
        renderTable(filteredUsers);
    });

    // Delegación de eventos para los botones de acción
    userTableBody.addEventListener('click', function(event) {
        if (event.target.classList.contains('revoke-btn')) {
            const userId = event.target.getAttribute('data-id');
            alert(`Revocando acceso al usuario con ID: ${userId}`);
            // Aquí iría el código para llamar a la API y revocar el acceso
        }
    });

    // Renderizar la tabla inicial
    renderTable(users);
});