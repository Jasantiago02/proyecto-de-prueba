import React, { useEffect, useState } from 'react';
import './vistaInmueble.css'; // Reutilizando el archivo de estilos
import { Sidebar } from '../../../components/sidebar/sidebar.jsx';
import { useParams } from 'react-router-dom';
export const EditarInmueble = () => {
        const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [address, setAddress] = useState(null);
    const [price, setPrice] = useState(null);
    const [status, setStatus] = useState(null);
    //const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    // ... otros estados (address, price, status)

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(`http://localhost:3000/houses/${id}`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setProperty(data);
                    setAddress(data.address);
                    setPrice(data.price);
                    setStatus(data.status);
                } else {
                    console.error("Error al traer los datos");
                }
            } catch (error) {
                console.error("Error de red", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProperty();
    }, [id]);

    const guardarCambios = async () =>{
            try{
                const token = localStorage.getItem('token');

                const data = {
                    address: address,
                    price: price,
                    status: status
                };

                console.log(data);

                const response = await fetch(`http://localhost:3000/houses/${id}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(data)
                });

                const userData = await response.json();
                alert("datos actualizados con exito");


            } catch (error) {
                console.error("Error de red", error);
            } finally {
                setLoading(false);
            }
        }

    const subir = (e) => {
            e.preventDefault();
            guardarCambios();
        };

    if (loading) return <div className='layout'><Sidebar/><div className='content'>Cargando...</div></div>;
    if (!property) return <div className='layout'><Sidebar/><div className='content'>Inmueble no encontrado</div></div>;
    return (
        <div className='layout'>
            <div className='sidebar'>
                 <Sidebar/>
            </div>
            <div className='content'>
                <div className="form-container">
                    <div className="card-form-user">
                        <div className="form-header">
                            <h3 className="form-title">Detalles del Inmueble</h3>
                            <p className="form-subtitle">Gestión de datos de propiedad y estado de venta.</p>
                        </div>

                        <form className="user-grid-form" onSubmit={subir}>
                            {/* ID - ReadOnly */}
                            <div className="input-field">
                                <label>ID Registro</label>
                                <div className="input-wrapper readonly">
                                    <input type="text" value={property.id} readOnly />
                                </div>
                            </div>

                            {/* Seller ID - ReadOnly */}
                            <div className="input-field">
                                <label>ID Vendedor (Asesor)</label>
                                <div className="input-wrapper readonly">
                                    <input type="text" value={property.sellerId} readOnly />
                                </div>
                            </div>

                            {/* Address - Editable */}
                            <div className="input-field full-width">
                                <label>Dirección de la Propiedad</label>
                                <div className="input-wrapper">
                                   
                                    <input 
                                        type="text" 
                                        value={property.address} 
                                        onChange={(e)=>setAddress(e.target.value)}
                                        placeholder="Calle, ciudad, estado..."
                                        required 
                                    />
                                </div>
                            </div>

                            {/* Price - Editable */}
                            <div className="input-field">
                                <label>Precio de Venta (USD)</label>
                                <div className="input-wrapper">
                                    <input 
                                        type="number" 
                                        placeholder="0.00"
                                        value={property.price} 
                                        onChange={(e)=>setPrice(e.target.value)}
                                        required 
                                    />
                                </div>
                            </div>

                            {/* Status - Editable */}
                            <div className="input-field">
                                <label>Estado de la Venta</label>
                                <div className="input-wrapper">
                                    <select defaultValue="active" onChange={(e)=>setStatus(e.target.value)}>
                                        <option value="disponible">Disponible</option>
                                        <option value="vendido"> Vendido</option>                                    
                                    </select>
                                </div>
                            </div>

                            {/* CreatedAt - ReadOnly */}
                            <div className="input-field">
                                <label>Fecha de Registro</label>
                                <div className="input-wrapper readonly">
                                    <input type="text" value="2026-03-10 14:22" readOnly />
                                </div>
                            </div>

                            {/* UpdatedAt - ReadOnly */}
                            <div className="input-field">
                                <label>Última Modificación</label>
                                <div className="input-wrapper readonly">
                                    <input type="text" value="2026-06-04 00:45" readOnly />
                                </div>
                            </div>

                            <div className="form-footer full-width">
                                <button type="button" className="btn-cancel">Descartar</button>
                                <button type="submit" className="btn-submit">Actualizar Inmueble</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
             
        </div>
       
    );
};