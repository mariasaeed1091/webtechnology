import React, { createContext, useContext, useState, useCallback } from "react";
import { authService } from "../services/apiService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.login(email, password);
      const { user, token, refreshToken } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("refreshToken", refreshToken);
      setUser(user);

      return user;
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Login failed";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(
    async (username, email, password, confirmPassword) => {
      setLoading(true);
      setError(null);
      try {
        const response = await authService.register(
          username,
          email,
          password,
          confirmPassword
        );
        const { user, token, refreshToken } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("refreshToken", refreshToken);
        setUser(user);

        return user;
      } catch (err) {
        const errorMsg = err.response?.data?.message || "Registration failed";
        setError(errorMsg);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    setUser(null);
  }, []);

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      return false;
    }

    try {
      const response = await authService.getCurrentUser();
      setUser(response.data.user);
      return true;
    } catch (err) {
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      setUser(null);
      return false;
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, error, login, register, logout, checkAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
