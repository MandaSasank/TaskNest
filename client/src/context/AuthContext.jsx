
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("tasknest_token");

    if (!token) {
      setLoading(false);
      return;
    }

    api.get("/auth/profile")
      .then((response) => setUser(response.data.user))
      .catch(() => {
        localStorage.removeItem("tasknest_token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    localStorage.setItem("tasknest_token", response.data.token);
    setUser(response.data.user);
    return response.data;
  };

  const register = async (details) => {
    const response = await api.post("/auth/register", details);
    localStorage.setItem("tasknest_token", response.data.token);
    setUser(response.data.user);
    return response.data;
  };

  const updateProfile = async (details) => {
    const response = await api.put("/auth/profile", details);
    setUser(response.data.user);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("tasknest_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
