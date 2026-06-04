import React, { useState } from 'react';
import './registrarInmueble.css';
import { Sidebar } from '../../../components/sidebar/sidebar.jsx';

export const RegistroInmueble = () => {
    const [address, setAddress] = useState(null);
    const [price, setPrice] = useState(null);
    const [sellerId, setSellerId] = useState(null);
    const [loading, setLoading] = useState(true);

    const registrar = async() => {
        try{
            const token = localStorage.getItem('token');
    
            const response = await fetch("http://localhost:3000/houses/register-sale", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` // Middleware JWT
                },
                body: JSON.stringify({
                    address: address,
                    price: price,
                    status: 'disponible',
                    sellerId: sellerId
                })
            });

            const data = await response.json();
            console.log(data);
            //alert("Registrado exitosamente");
        } catch (error) {
            console.error('Error de red:', error);
        } 
    }

    const limpiar = async () => {
        setAddress("");
        setPrice("");
        setSellerId("");
    }

    const handleRegistro = (e) => {
        e.preventDefault();
        if(window.confirm('¿Estás seguro de desactivar este usuario?')){
            registrar();
            //limpiar();
        }
    }

    return (
        <div className='layout'>
            <aside className="sidebar-container">                    
                <Sidebar/>
            </aside>
            
            <main className='content'>
                <div className="registration-header">
                    <div>
                        <h1>Property Registration</h1>
                        <p>Register a new real estate unit into the system inventory.</p>
                    </div>
                </div>

                <form className="card-form" onSubmit={handleRegistro}>
                    <div className="card-header">
                        <span className="material-symbols-outlined">real_estate_agent</span>
                        <h3>Property Details & Assignment</h3>
                    </div>
                    
                    <div className="form-body">
                        {/* Address - Full Width porque suele ser larga */}
                        <div className="input-group full-width">
                            <label>Full Address *</label>
                            <input 
                                type="text" 
                                placeholder="e.g. Av. Francisco de Miranda, Edif. Galipán, Chacao" value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required 
                            />
                        </div>

                        {/* Price */}
                        <div className="input-group">
                            <label>Listing Price (USD) *</label>
                            <input 
                                type="number" 
                                placeholder="0.00" 
                                min="0"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required 
                            />
                        </div>

                        
                        


                        <div className="input-group">
                            <label>Seller / Agent ID *</label>
                            <input 
                                type="number" 
                                placeholder="AGENT-XXXX" 
                                value={sellerId}
                                onChange={(e) => setSellerId(e.target.value)}
                                required 
                            />
                        </div>
                        <div className="form-actions full-width">
                            <button type="button" className="btn-discard">Cancel</button>
                            <button type="submit" className="btn-save">Register Property</button>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};