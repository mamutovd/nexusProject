import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("nexus_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username, password) => {
    if (!username.trim() || !password.trim()) {
      throw new Error("Please fill in all fields");
    }
    const userData = {
      id: 1,
      username,
      avatar: username.slice(0, 2).toUpperCase(),
      role: username.toLowerCase() === "admin" ? "admin" : "user",
    };
    localStorage.setItem("nexus_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("nexus_user");
    setUser(null);
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}