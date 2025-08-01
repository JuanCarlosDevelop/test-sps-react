import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./SignIn";
import Users from "./Users";
import Home from "./Home";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [userType, setUserType] = useState("");

  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserType(payload.type);
      } catch {
        handleLogout();
      }
    }
  }, [token]);

  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    setToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUserType("");
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={!token ? <SignIn onLogin={handleLogin} /> : <Navigate to="/users" />}
        />
        <Route
          path="/users"
          element={token ? <Users token={token} userType={userType} onLogout={handleLogout} /> : <Navigate to="/login" />}
        />
        <Route
          path="/"
          element={<Home token={token} onLogout={handleLogout} />}
        />
      </Routes>
    </BrowserRouter>
  );
}