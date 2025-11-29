import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser, switchRole } from "../api/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);  // { id, name, email, role }
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load from localStorage on first render
  useEffect(() => {
    const savedToken = localStorage.getItem("ecothrift_token");
    const savedUser = localStorage.getItem("ecothrift_user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  const saveSession = (tokenValue, userData) => {
    setToken(tokenValue);
    setUser(userData);
    localStorage.setItem("ecothrift_token", tokenValue);
    localStorage.setItem("ecothrift_user", JSON.stringify(userData));
  };

  const clearSession = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("ecothrift_token");
    localStorage.removeItem("ecothrift_user");
  };

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    saveSession(res.data.token, res.data.user);
    return res.data.user;
  };

  const register = async (name, email, password) => {
    const res = await registerUser({ name, email, password });
    saveSession(res.data.token, res.data.user);
    return res.data.user;
  };

  const logout = () => {
    clearSession();
  };

  const changeRole = async (targetRole) => {
    if (!token) return;
    const res = await switchRole(token, targetRole);
    const updatedUser = { ...user, role: res.data.role };
    setUser(updatedUser);
    localStorage.setItem("ecothrift_user", JSON.stringify(updatedUser));
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    changeRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
