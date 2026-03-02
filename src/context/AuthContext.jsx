// src/context/AuthContext.jsx
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Stores { id, name, role }
  const [loading, setLoading] = useState(false);

  // Logic to simulate login
  const login = (email, password, role) => {
    setLoading(true);
    // In a real app, this would be an API call
    setTimeout(() => {
      setUser({ name: "Alex Johnson", role: role, id: "MED-123" });
      setLoading(false);
    }, 1000);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);