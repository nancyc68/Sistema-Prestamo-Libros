document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const booksTableBody = document.getElementById('booksTable').querySelector('tbody');

    // Datos de libros de ejemplo, incluyendo su estado de disponibilidad
    const books = [
        { id: 1, title: 'El Gran Gatsby', state: 'Disponible' },
        { id: 2, title: '1984', state: 'Prestado' },
        { id: 3, title: 'Cien años de soledad', state: 'Disponible' },
        { id: 4, title: 'Don Quijote de la Mancha', state: 'Disponible' },
        { id: 5, title: 'En llamas', state: 'Prestado' },
    ];

    // Función para renderizar la tabla con los libros filtrados
    function renderTable(data) {
        booksTableBody.innerHTML = ''; // Limpiar la tabla
        if (data.length === 0) {
            booksTableBody.innerHTML = '<tr><td colspan="2">No se encontraron libros.</td></tr>';
            return;
        }
        data.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.title}</td>
                <td>${book.state}</td>
            `;
            booksTableBody.appendChild(row);
        });
    }

    // Funcionalidad de búsqueda en tiempo real
    searchInput.addEventListener('keyup', function() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm)
        );
        renderTable(filteredBooks);
    });

    // Cargar la tabla inicial con todos los libros
    renderTable(books);
});