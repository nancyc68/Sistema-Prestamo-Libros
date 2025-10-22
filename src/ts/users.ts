import { getUsuarios } from '../endpoints/listUsers';
import '../css/buttons.css';

async function cargarUsuarios() {
    const tbody = document.querySelector('tbody')!
    tbody.innerHTML = '<tr><td colspan="5">Cargando...</td></tr>'

    try {
        const usuarios = await getUsuarios()
        console.log(usuarios)
        tbody.innerHTML = usuarios
            .map(
                (u) => `
        <tr>
          <td>${u.id_user}</td>
          <td>${u.first_name}</td>
          <td>${u.last_name}</td>
          <td>${u.email}</td>
          <td>${u.matricula}</td>
          <td>${u.Roles.role}</td>
          
          <td>
          <button style='padding: 5px;' onclick="alert('Editar usuario ${u.id_user}')">Editar</button>
          <button style='padding: 5px;' onclick="alert('Eliminar usuario ${u.id_user}')">Eliminar</button>
          </td>
        </tr>
      `
            )
            .join('')
    } catch (err: any) {
        console.error('Error al obtener usuarios:', err)
        tbody.innerHTML = `<tr><td colspan="5">Error al cargar usuarios.</td></tr>`
    }
}

cargarUsuarios()