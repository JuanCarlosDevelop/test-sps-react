import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home({ token, onLogout }) {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", textAlign: "center" }}>
      <h1>Bienvenido al Sistema de Usuarios</h1>
      
      {token ? (
        <>
          <p>Ya estás autenticado en el sistema</p>
          <div style={{ marginTop: 20 }}>
            <button 
              onClick={() => navigate("/users")}
              style={{ 
                padding: "10px 20px", 
                marginRight: 10,
                backgroundColor: "#007bff", 
                color: "white", 
                border: "none" 
              }}
            >
              Ir a Usuarios
            </button>
            <button 
              onClick={onLogout}
              style={{ 
                padding: "10px 20px", 
                backgroundColor: "#6c757d", 
                color: "white", 
                border: "none" 
              }}
            >
              Cerrar sesión
            </button>
          </div>
        </>
      ) : (
        <>
          <p>Por favor inicia sesión para acceder al sistema</p>
          <button 
            onClick={() => navigate("/login")}
            style={{ 
              padding: "10px 20px", 
              marginTop: 20,
              backgroundColor: "#28a745", 
              color: "white", 
              border: "none" 
            }}
          >
            Iniciar sesión
          </button>
        </>
      )}
    </div>
  );
}