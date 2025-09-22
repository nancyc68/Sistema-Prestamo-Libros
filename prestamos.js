document.addEventListener('DOMContentLoaded', function() {
    const loansTableBody = document.getElementById('loansTable').querySelector('tbody');

    // Datos de préstamos de ejemplo. En un proyecto real, estos datos vendrían de una API.
    let loans = [
        { id: 1, book: '1984', user: 'Carlos Torres' },
        { id: 2, book: 'En llamas', user: 'Ana López' }
    ];

    // Función para renderizar la tabla con los datos actuales
    function renderTable(data) {
        loansTableBody.innerHTML = '';
        data.forEach(loan => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${loan.id}</td>
                <td>${loan.book}</td>
                <td>${loan.user}</td>
                <td>
                    <button class="action-btn return-btn" data-id="${loan.id}">Devolver</button>
                </td>
            `;
            loansTableBody.appendChild(row);
        });
    }

    // Delegación de eventos para el botón de devolución
    loansTableBody.addEventListener('click', function(event) {
        const targetBtn = event.target;
        if (targetBtn.classList.contains('return-btn')) {
            const loanId = targetBtn.getAttribute('data-id');
            alert(`Devolviendo el préstamo con ID: ${loanId}`);
            
            // Lógica para eliminar el préstamo del array
            // Esto simula la devolución del libro.
            loans = loans.filter(loan => loan.id != loanId);

            // Volver a renderizar la tabla para mostrar el cambio
            renderTable(loans);
        }
    });

    // Renderizar la tabla inicial
    renderTable(loans);
});