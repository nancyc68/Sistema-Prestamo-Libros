document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const bookTableBody = document.getElementById('bookTable').querySelector('tbody');

    // Datos de libros de ejemplo. En un proyecto real, estos datos vendrían de una base de datos.
    let books = [
        { id: 1, title: 'El Gran Gatsby', state: 'Disponible' },
        { id: 2, title: '1984', state: 'Prestado' },
        { id: 3, title: 'Cien años de soledad', state: 'Disponible' },
        { id: 4, title: 'Don Quijote de la Mancha', state: 'Disponible' }
    ];

    // Función para renderizar la tabla con los datos actuales
    function renderTable(data) {
        bookTableBody.innerHTML = '';
        data.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.title}</td>
                <td>${book.state}</td>
                <td>
                    <button class="action-btn" data-id="${book.id}">${book.state === 'Disponible' ? 'Prestar' : 'Devolver'}</button>
                    <button class="action-btn delete-btn" data-id="${book.id}">Eliminar</button>
                </td>
            `;
            bookTableBody.appendChild(row);
        });
    }

    // Funcionalidad de búsqueda
    searchInput.addEventListener('keyup', function() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm)
        );
        renderTable(filteredBooks);
    });

    // Delegación de eventos para los botones de acción
    bookTableBody.addEventListener('click', function(event) {
        const targetBtn = event.target;
        if (targetBtn.classList.contains('action-btn')) {
            const bookId = targetBtn.getAttribute('data-id');
            const action = targetBtn.textContent;
            
            if (action === 'Prestar') {
                alert(`Prestando el libro con ID: ${bookId}`);
                // Lógica para cambiar el estado a 'Prestado' y persistirlo en el servidor
                // Ejemplo: books.find(b => b.id == bookId).state = 'Prestado';
            } else if (action === 'Devolver') {
                alert(`Devolviendo el libro con ID: ${bookId}`);
                // Lógica para cambiar el estado a 'Disponible'
                // Ejemplo: books.find(b => b.id == bookId).state = 'Disponible';
            }
            renderTable(books); // Vuelve a renderizar la tabla para actualizar los estados
        } else if (targetBtn.classList.contains('delete-btn')) {
            const bookId = targetBtn.getAttribute('data-id');
            alert(`Eliminando el libro con ID: ${bookId}`);
            // Lógica para eliminar el libro del array y del servidor
            // Ejemplo: books = books.filter(book => book.id != bookId);
            renderTable(books);
        }
    });

    // Renderizar la tabla inicial
    renderTable(books);
});