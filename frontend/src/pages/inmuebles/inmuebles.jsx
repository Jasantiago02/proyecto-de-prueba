import { useEffect, useState } from "react";
import { Sidebar } from "../../components/sidebar/sidebar.jsx";
import "./inmuebles.css";
export const Inmuebles = () => {
    const [propertys, setPropertys] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const fetchAllPropertys = async () => {
            try{
                const token = localStorage.getItem('token');

                const response = await fetch(`http://localhost:3000/houses/`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}` // Middleware JWT
                    }
                });
                //const data = await response.json();
                //console.log(data);
                if (response.ok) {
                    const data = await response.json();
                    // La API devuelve { users: [...    ] }, normalizamos la propiedad IsActive a isActive
                    //const propertysArray = Array.isArray(data) ? data : data. || [];
                    setPropertys(data);
                    //console.log(data);
                } else {
                    console.error('Error al obtener usuarios');
                }
            } catch (error) {
                console.error('Error de red:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchAllPropertys();
    }, []);

    const fetchAllPropertys = async () => {
            try{
                const token = localStorage.getItem('token');

                const response = await fetch(`http://localhost:3000/houses/`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}` // Middleware JWT
                    }
                });
                //const data = await response.json();
                //console.log(data);
                if (response.ok) {
                    const data = await response.json();
                    // La API devuelve { users: [...    ] }, normalizamos la propiedad IsActive a isActive
                    //const propertysArray = Array.isArray(data) ? data : data. || [];
                    setPropertys(data);
                    //console.log(data);
                } else {
                    console.error('Error al obtener usuarios');
                }
            } catch (error) {
                console.error('Error de red:', error);
            } finally {
                setLoading(false);
            }
        }

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de desactivar este usuario?')) {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(`http://localhost:3000/houses/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.ok) {
                    // Actualizamos el estado local para reflejar el cambio sin recargar
                    //setPor(users.map(u => u.id === id ? { ...u, isActive: false } : u));
                    fetchAllPropertys();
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
                <h1>Lista de Inmuebles</h1>
                 <a href="/registerProperty"><button> Agregar nueva venta</button></a>
                <table className="table-css">
                    <thead>
                        <tr>
                            <td> id </td>
                            <td> address </td>
                            <td> price </td>
                            <td> status </td>
                            <td> SellerId </td>
                            <td> Created </td>
                            <td> Update </td>
                            <td> Acciones</td>
                        </tr>
                   </thead>
                   <tbody>
                    {loading ? (
                            <tr><td colSpan="7">Cargando usuarios...</td></tr>
                        ) : (
                            propertys.map((property) => (
                                <tr key={property.id}>
                                    <td>{property.id}</td>
                                    <td>{property.address}</td>
                                    <td>{property.price}</td>
                                    <td>{property.status}</td>
                                    <td>{property.sellerId}</td>
                                    <td>{property.createdAt}</td>
                                    <td>{property.updatedAt}</td>
                                    <td>
                                        <button onClick={() => window.location.href = `/UpdateSale/${property.id}`}>Editar</button>
                                        <button onClick={()=>{handleDelete(property.id)}}>Eliminar</button> 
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