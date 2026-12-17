import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import {Inmuebles} from './pages/inmuebles/inmuebles.jsx';
import {Usuarios} from './pages/usuarios/usuarios.jsx';
import {Login} from './pages/login/login.jsx';
import {Registro} from './pages/usuarios/registro/registrarUser.jsx'
import {RegistroInmueble} from './pages/inmuebles/registrar/registrarInmueble.jsx';
import {FormularioUsuario} from './pages/usuarios/perfil_usuario/perfilUser.jsx';
import {CambioPassword} from './pages/usuarios/perfil_usuario/cambiarPassword.jsx';
import {EditarInmueble} from './pages/inmuebles/vista_inmueble/vistaInmueble.jsx';
import "./main.css";

const verificarSesion = () => {
  const token= localStorage.getItem('token');
  if(!token && window.location.pathname !== '/') {
    window.location.href = '/';
  }

}
verificarSesion();
window.addEventListener('popstate', (event)=>{
  verificarSesion();
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Rutas login */}
        <Route path="/" element={<Login />} />
        {/* Rutas listados */}
        <Route path="/inmueblelist" element={<Inmuebles />} />
        <Route path="/userlist" element={<Usuarios />} />
        {/* Rutas registros */}
        <Route path="/registerUser" element={<Registro />} />
        <Route path="/registerProperty" element={<RegistroInmueble />} />
        {/* Rutas editar */}
        <Route path="/perfilUser/:id" element={<FormularioUsuario />} />
        <Route path="/changePasword/:id" element={<CambioPassword />} />
        <Route path="/UpdateSale/:id" element={<EditarInmueble />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
