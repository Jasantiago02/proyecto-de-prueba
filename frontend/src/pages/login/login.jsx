import { useState } from "react";
import "./login.css";

// Función para decodificar el JWT y obtener su contenido
const parseJwt = (token) => {
  try {
    // Si el token es null, undefined o una cadena vacía, salimos
    if (!token || typeof token !== 'string') return null;

    const parts = token.split('.');
    if (parts.length < 2) return null; 

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    
    const jsonPayload = decodeURIComponent(
      window.atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error al decodificar el token:", error);
    return null;
  }
};

export const Login = () => {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const isDisabled = !password || !email;

    const handleLogin = (e) => {
        e.preventDefault();
        console.log(password, email);
        
        const data = {
            email: email,
            password: password
        };

        fetch("http://localhost:3000/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(res => res.json())
        .then(result => {
          console.log(result);
            if(result.token){
                localStorage.setItem("token", result.token);
                
                const payload = parseJwt(result.token);
                console.log("Token decodificado:", payload);
                if (payload && payload.privilege === "administrador") {
                    window.location.href='/userlist';
                }
                window.location.href='/inmueblelist';
                console.log(payload.privilege);
              
            } else {
                console.error("No se recibió un token válido:", result);
            }
        })
        .catch(error => {
            console.error("Error:", error);
        });
    };

    return (
    <div className="login-container">
        <div className="login-logo">
            <img src="imagenes/azimut.png" alt="Logo" width={200}/>
        </div>
      <div className="login-card">
        <h2 className="login-title">Iniciar sesión</h2>
        <p className="text-center">Accede a tu panel de venta inmobiliaria</p>
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label>Correo electrónico *</label>
            <input 
              type="email" 
              placeholder="tu@email.com" 
              minLength={6} 
              maxLength={50} 
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              required
            />
          </div>
          <div className="form-group">
            <label>Contraseña *</label>
            <input 
              type="password" 
              placeholder="**********" 
              minLength={2} 
              maxLength={16} 
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
          </div>
          <button type="submit" className="login-button" disabled={isDisabled}>
            Iniciar sesión
          </button>
        </form>
      </div>
      <footer className="login-footer">
        <p>© 2026 prueba.</p>
        <ul>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Support</li>
        </ul>
      </footer>
    </div>
  );
};
