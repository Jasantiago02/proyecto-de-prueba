import React, { useState } from 'react';
import { useEffect } from 'react';
import './registrarUser.css';
import { Sidebar } from '../../../components/sidebar/sidebar.jsx';

export const Registro = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [id, setId] = useState(null);
    const [name, setName] = useState(null);
    const [email, setEmail] = useState(null);
    const [password, setPassword] = useState(null);
    const register = async () =>{
        const token = localStorage.getItem('token');

        const result = await fetch('http://localhost:3000/auth/register',{
            method: 'POST', 
            headers: {'Content-Type': 'application/json',
                     'Authorization': `Bearer ${token}`},
            body: JSON.stringify({
                id: id,
                name: name,
                email: email,
                password: password,
                IsActive: true
            })
        });

    }

    const limpiar = async() => {
        setId("");
        setName("");
        setEmail("");
        setPassword("");
    }

    const handleRegister = (e) => {
        e.preventDefault();
        if(window.confirm('¿Estás de registrar este usuario?')){
            register();
            limpiar();
        }
        
    }
    return (
        <div className='layout'>
            <aside className="sidebar-container">                    
                <Sidebar/>
            </aside>
            
            <main className='content'>
                {/* Agregamos el header que estaba en el CSS pero no en el JSX */}
                <div className="registration-header">
                    <div>
                        <h1>User Registration</h1>
                        <p>Provision a new administrative or field agent account.</p>
                    </div>
                </div>

                <form className="card-form" onSubmit={handleRegister}>
                    <div className="card-header">
                        <span className="material-symbols-outlined">badge</span>
                        <h3>Identity & Credentials</h3>
                    </div>
                    
                    <div className="form-body">
                        <div className="input-group">
                            <label>Employee ID *</label>
                            <input type="text" placeholder="12345678" inputMode="numeric"
                            pattern="\d{7,9}"  minLength={7} maxLength={9} value={id}
                            onChange={(e) => setId(e.target.value)} required />
                        </div>

                        <div className="input-group">
                            <label>Name</label>
                            <input type="text" placeholder="John" value={name}
                            onChange={(e) => setName(e.target.value)} />
                        </div>                        

                        <div className="input-group">
                            <label>Email *</label>
                            <input type="text" placeholder="tucorreo@gmail.com" maxLength={"50"} value={email}
                            onChange={(e) => setEmail(e.target.value)}  required />
                        </div>
                        
                        {/* Wrapper corregido para que el icono funcione */}
                        <div className="input-group password-wrapper">
                            <label>Security Password</label>
                            <div className="input-relative">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="••••••••" maxLength={"16"} minLength={"8"}   value={password}
                            onChange={(e) => setPassword(e.target.value)} required />
                                <span 
                                    className="material-symbols-outlined password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? 'ver' : 'ver'}
                                </span>
                            </div>
                        </div>

                        <div className="form-actions full-width">
                            <button type="button" className="btn-discard" onClick={limpiar}>Discard</button>
                            <button type="submit" className="btn-save">Save Account</button>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};