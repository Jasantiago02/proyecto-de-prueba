import React, { useState } from 'react';
import './perfilUser.css';
import { Sidebar } from '../../../components/sidebar/sidebar.jsx';
import { useParams } from 'react-router-dom';

export const CambioPassword = () => {
    const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false });
    const { id } = useParams();

    // ✅ Estado unificado: currentPassword, newPassword, confirmPassword
    const [passwords, setPasswords] = useState({
        currentPassword: '',   // ← importante: se llama currentPassword
        newPassword: '',
        confirmPassword: ''
    });

    const toggleVisibility = (field) => {
        setShowPass(prev => ({ ...prev, [field]: !prev[field] }));
    };

    const handleChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (passwords.newPassword !== passwords.confirmPassword) {
            alert("Las nuevas contraseñas no coinciden.");
            return;
        }
        if (passwords.newPassword.length < 8) {
            alert("La nueva contraseña debe tener al menos 8 caracteres.");
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:3000/users/${id}/password`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    oldPassword: passwords.currentPassword,  // ✅ CORREGIDO: usa currentPassword
                    newPassword: passwords.newPassword
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Contraseña actualizada con éxito");
                setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
            } else {
                alert(data.message || "Error al actualizar la contraseña");
            }
        } catch (error) {
            console.error("Error de red:", error);
            alert("No se pudo conectar con el servidor");
        }
    };

    return (
        <div className='layout'>
            <div className='sidebar'>
                <Sidebar/>
            </div>
            <div className='content'>
                <div className="form-container">
                    <div className="card-form-user">
                        <div className="form-header">
                            <h3 className="form-title">Seguridad de la Cuenta</h3>
                            <p className="form-subtitle">Actualiza tu contraseña para mantener tu cuenta protegida.</p>
                        </div>

                        <form className="user-grid-form" onSubmit={handleSubmit}>
                            {/* Contraseña Actual */}
                            <div className="input-field full-width">
                                <label>Contraseña Actual</label>
                                <div className="input-wrapper">
                                    <input 
                                        name="currentPassword" 
                                        type={showPass.current ? "text" : "password"} 
                                        placeholder="Introduce tu contraseña actual" 
                                        value={passwords.currentPassword} 
                                        onChange={handleChange}
                                        required 
                                    />
                                    <button type="button" onClick={() => toggleVisibility('current')}>Ver</button>
                                </div>
                            </div>

                            {/* Nueva Contraseña */}
                            <div className="input-field">
                                <label>Nueva Contraseña</label>
                                <div className="input-wrapper">
                                    <input 
                                        name="newPassword"
                                        type={showPass.new ? "text" : "password"} 
                                        placeholder="Mínimo 8 caracteres" 
                                        value={passwords.newPassword}
                                        onChange={handleChange}
                                        required 
                                    />
                                    <button type="button" onClick={() => toggleVisibility('new')}>Ver</button>
                                </div>
                            </div>

                            {/* Confirmar Nueva Contraseña */}
                            <div className="input-field">
                                <label>Confirmar Nueva Contraseña</label>
                                <div className="input-wrapper">
                                    <input 
                                        name="confirmPassword"
                                        type={showPass.confirm ? "text" : "password"} 
                                        placeholder="Repite la contraseña" 
                                        value={passwords.confirmPassword}
                                        onChange={handleChange}
                                        required 
                                    />
                                    <button type="button" onClick={() => toggleVisibility('confirm')}>Ver</button>
                                </div>
                            </div>

                            <div className="form-footer full-width">
                                <button type="button" className="btn-cancel" onClick={() => setPasswords({currentPassword: '', newPassword: '', confirmPassword: ''})}>
                                    Limpiar
                                </button>
                                <button type="submit" className="btn-submit">Actualizar Contraseña</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};