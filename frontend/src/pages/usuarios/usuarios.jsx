import { useState } from "react";
import { useEffect } from "react";
import { Sidebar } from "../../components/sidebar/sidebar.jsx";
import "./usuarios.css";
export const Usuarios = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                // Recuperamos el token del localStorage (donde lo guardaste al hacer login)
                const token = localStorage.getItem('token');

                const response = await fetch(`http://localhost:3000/users/`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}` // Middleware JWT
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    // La API devuelve { users: [...    ] }, normalizamos la propiedad IsActive a isActive
                    const usersArray = Array.isArray(data) ? data : data.users || [];
                    setUsers(usersArray.map(u => ({ ...u, isActive: u.IsActive || u.isActive })));
                } else {
                    console.error('Error al obtener usuarios');
                }
            } catch (error) {
                console.error('Error de red:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    // Función para manejar el borrado lógico desde la tabla
    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de desactivar este usuario?')) {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(`http://localhost:3000/users/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.ok) {
                    // Actualizamos el estado local para reflejar el cambio sin recargar
                    setUsers(users.map(u => u.id === id ? { ...u, isActive: false } : u));
                }
            } catch (error) {
                console.error('Error al eliminar:', error);
            }
        }
    };
    return(
        <div className="layout">
            <div className="sidebar">                    
                <Sidebar/>
            </div>
            <div className="content">
                <h1>Lista de Usuarios</h1>
                <a href="/registerUser"><button> Agregar nuevo usuario</button></a>
                <table className="table-css">
                    <thead>
                        <tr>
                            <td> id </td>
                            <td> name </td>
                            <td> email </td>
                            <td> Active </td>
                            <td> Created </td>
                            <td> Update </td>
                            <td> Acciones</td>
                        </tr>
                   </thead>
                   <tbody>
                        {loading ? (
                            <tr><td colSpan="7">Cargando usuarios...</td></tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.isActive ? '✅ Sí' : '❌ No'}</td>
                                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                                    <td>{new Date(user.updatedAt).toLocaleDateString()}</td>
                                    <td>
                                        <button onClick={() => window.location.href = `/perfilUser/${user.id}`}>Editar</button>
                                        <button onClick={() => handleDelete(user.id)} style={{color: 'red'}}>Eliminar</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}