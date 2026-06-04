import React from 'react';
import './perfilUser.css';
import { useState } from 'react';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Sidebar } from '../../../components/sidebar/sidebar.jsx';
export const FormularioUsuario = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [IsActive, setIsActive] = useState(null);
    const [fechaCreated, setfechacreated] = useState(null);
    const [fechaUpdated, setfechaUpdated] = useState(null);
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const token = localStorage.getItem('token');
                // 2. Usamos el ID capturado en la URL del fetch
                const response = await fetch(`http://localhost:3000/users/${id}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    setUser(data);
                    setfechacreated(new Date(data.createdAt));
                    setfechaUpdated(new Date(data.updatedAt));
                } else {
                    console.error("Error al traer los datos");
                }
                
            } catch (error) {
                console.error("Error de red", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
   
    }, [id]);
    const guardarCambios = async () =>{
            try{
                const token = localStorage.getItem('token');

                const data = {
                    email: user.email,
                    name: user.name,
                    IsActive:IsActive
                };

                console.log(data);

                const response = await fetch(`http://localhost:3000/users/${id}`, {
                    method: 'PUT',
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

    if (loading) return <p>Cargando datos del usuario...</p>;
    if (!user) return <p>Usuario no encontrado.</p>;
    return (
        <div className='layout'>
            <div className="sidebar">                    
                <Sidebar/>
            </div>
            <div className='content'>
                <div className="form-container">
                <div className="card-form-user">
                    <div className="form-header">
                        <h3 className="form-title">Información del Usuario</h3>
                        <p className="form-subtitle">Gestión de credenciales y metadatos del sistema.</p>
                    </div>

                    <form className="user-grid-form" onSubmit={subir}>
                        {/* ID del Usuario */}
                        <div className="input-field">
                            <label>ID Usuario</label>
                            <div className="input-wrapper readonly">
                                <input type="text" defaultValue={user.id} readOnly />
                            </div>
                        </div>

                        {/* Nombre completo */}
                        <div className="input-field">
                            <label>Nombre Completo</label>
                            <div className="input-wrapper">
                                <input type="text" defaultValue={user.name} required />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="input-field">
                            <label>Correo Electrónico</label>
                            <div className="input-wrapper">
                                <input type="email" defaultValue={user.email} required />
                            </div>
                        </div>

                        {/* Estado Activo */}
                        <div className="input-field">
                            <label>Estado de Cuenta</label>
                            <div className="input-wrapper">
                                <select defaultValue={user.IsActive}
                            onChange={(e) => setIsActive(e.target.value)}>
                                    <option value="true">Activo</option>
                                    <option value="false">Inactivo</option>
                                </select>
                            </div>
                        </div>

                        {/* Fecha de Creación */}
                        <div className="input-field">
                            <label>Creado el</label>
                            <div className="input-wrapper readonly">
                                <input type="text" defaultValue={fechaCreated.toLocaleDateString('es-ES')} readOnly />
                            </div>
                        </div>

                        {/* Última Actualización */}
                        <div className="input-field">
                            <label>Última Actualización</label>
                            <div className="input-wrapper readonly">
                                <input type="text" defaultValue={fechaUpdated.toLocaleDateString('es-ES')} readOnly />
                            </div>
                        </div>
                        <button type="button" className="btn-submit" onClick={() => window.location.href = `/changePasword/${user.id}`}>Cambiar Contraseña</button>
                        <div className="form-footer full-width">

                            <button type="button" className="btn-cancel">Descartar</button>                            
                            <button type="submit" className="btn-submit" >Guardar Cambios</button>
                        </div>
                    </form>
                </div>
                </div>
            </div>
            
        </div>
    );
};