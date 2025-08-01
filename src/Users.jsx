import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserModal from "./UserModal";

export default function Users({ token, userType, onLogout }) {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ email: "", name: "", type: "user", password: "" });
  const [error, setError] = useState("");
  const [editingEmail, setEditingEmail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, [token]);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:3001/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401 || res.status === 403) {
        onLogout();
        navigate("/login");
        return;
      }

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError("Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const method = editingEmail ? "PUT" : "POST";
    const url = editingEmail
      ? `http://localhost:3001/users/${encodeURIComponent(editingEmail)}`
      : "http://localhost:3001/users";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Error en la operación");
      }

      setForm({ email: "", name: "", type: "user", password: "" });
      setEditingEmail(null);
      setShowModal(false);
      fetchUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setForm({
      email: user.email,
      name: user.name,
      type: user.type,
      password: "",
    });
    setEditingEmail(user.email);
    setShowModal(true);
  };

  const handleDelete = async (email) => {
    if (!window.confirm(`¿Estás seguro de eliminar al usuario ${email}?`)) return;

    setError("");
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:3001/users/${encodeURIComponent(email)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Error al eliminar usuario");
      }

      fetchUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setForm({ email: "", name: "", type: "user", password: "" });
    setEditingEmail(null);
    setError("");
    setShowModal(false);
  };

  const openCreateModal = () => {
    setForm({ email: "", name: "", type: "user", password: "" });
    setEditingEmail(null);
    setError("");
    setShowModal(true);
  };

  if (loading && users.length === 0) {
    return <div style={{ textAlign: "center", marginTop: 40 }}>Cargando usuarios...</div>;
  }

  return (
    <div style={{ maxWidth: 800, margin: "20px auto", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Administración de Usuarios</h2>
        <div>
          <span style={{ marginRight: 10 }}>Tipo: {userType}</span>
          <button
            onClick={onLogout}
            style={{
              padding: "8px 15px",
              backgroundColor: "#007bff",  
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              fontWeight: "500",
              fontSize: "14px",
              marginLeft: "10px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      <button
        onClick={openCreateModal}
        style={{
          padding: "8px 15px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          marginBottom: 20
        }}
      >
        Crear Nuevo Usuario
      </button>

      <UserModal
        show={showModal}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        form={form}
        onChange={handleChange}
        error={error}
        loading={loading}
        editingEmail={editingEmail}
      />

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <th style={{ padding: 10, textAlign: "left", borderBottom: "1px solid #ddd" }}>Email</th>
              <th style={{ padding: 10, textAlign: "left", borderBottom: "1px solid #ddd" }}>Nombre</th>
              <th style={{ padding: 10, textAlign: "left", borderBottom: "1px solid #ddd" }}>Tipo</th>
              <th style={{ padding: 10, textAlign: "left", borderBottom: "1px solid #ddd" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: 10, textAlign: "center" }}>
                  No hay usuarios registrados
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.email} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: 10 }}>{user.email}</td>
                  <td style={{ padding: 10 }}>{user.name}</td>
                  <td style={{ padding: 10 }}>{user.type}</td>
                  <td style={{ padding: 10 }}>
                    <button
                      onClick={() => handleEdit(user)}
                      style={{
                        padding: "5px 10px",
                        marginRight: 5,
                        backgroundColor: "#ffc107",
                        border: "none"
                      }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(user.email)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none"
                      }}
                    >
                      Eliminar
                    </button>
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