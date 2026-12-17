import { useState } from "react";
import "./sidebar.css";

export const Sidebar = () =>{
    const logout = async () =>{
        localStorage.removeItem('token');
        window.location.href= '/';
    }
    
    return( 
        <aside>
            <header className="title-sidebar">
                <h2>Prueba Tecnica Pro</h2>
            </header>
            <main className="flex-grow">
                <ul className="list">
                    <li className="btn"><a href="/userlist" >Usuarios</a></li>
                    <li className="btn"><a href="/inmueblelist">Inmuebles</a></li>
                    <li className="btn"><a className="btn-logout" onClick={logout}>Cerrar Sesion</a></li>
                </ul>
            </main>
        </aside>
    );
}

