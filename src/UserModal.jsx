import React from "react";

const UserModal = ({
    show,
    onClose,
    onSubmit,
    form,
    onChange,
    error,
    loading,
    editingEmail
}) => {
    if (!show) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
        }}>
            <div style={{
                backgroundColor: "white",
                padding: 20,
                borderRadius: 5,
                width: "100%",
                maxWidth: 500
            }}>
                <h3>{editingEmail ? "Editar Usuario" : "Crear Nuevo Usuario"}</h3>
                <form onSubmit={onSubmit}>
                    <div style={{ marginBottom: 15 }}>
                        <label style={{ display: "block", marginBottom: 5 }}>Correo electrónico</label>
                        <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={onChange}
                            required
                            disabled={!!editingEmail}
                            style={{ width: "100%", padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 15 }}>
                        <label style={{ display: "block", marginBottom: 5 }}>Nombre</label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={onChange}
                            required
                            style={{ width: "100%", padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 15 }}>
                        <label style={{ display: "block", marginBottom: 5 }}>Tipo</label>
                        <select
                            name="type"
                            value={form.type}
                            onChange={onChange}
                            required
                            style={{ width: "100%", padding: 8 }}
                        >
                            <option value="admin">Administrador</option>
                            <option value="user">Usuario normal</option>
                        </select>
                    </div>

                    <div style={{ marginBottom: 15 }}>
                        <label style={{ display: "block", marginBottom: 5 }}>
                            {editingEmail ? "Nueva contraseña (opcional)" : "Contraseña"}
                        </label>
                        <input
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={onChange}
                            required={!editingEmail}
                            style={{ width: "100%", padding: 8 }}
                        />
                    </div>

                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                        <button
                            type="button"
                            onClick={onClose}
                            style={{
                                padding: "8px 15px",
                                marginRight: 10,
                                backgroundColor: "#6c757d",
                                color: "white",
                                border: "none"
                            }}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                padding: "8px 15px",
                                backgroundColor: "#28a745",
                                color: "white",
                                border: "none"
                            }}
                        >
                            {editingEmail ? "Actualizar" : "Crear"}
                        </button>
                    </div>
                </form>

                {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
            </div>
        </div>
    );
};

export default UserModal;