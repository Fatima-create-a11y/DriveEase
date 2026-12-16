
import { createContext, useState, useEffect } from "react";

import {
  loginUser,
  registerUser,
  logoutUser,
  getCurrentUser,
} from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the correct authenticated user on page refresh.
  useEffect(() => {
    const savedUser = getCurrentUser();
    setUser(savedUser);
    setLoading(false);
  }, []);

  // Login an existing customer or administrator.
  const login = async (formData) => {
    const result = await loginUser(formData);

    if (result.success) {
      setUser(result.user);
    }

    return result;
  };

  // Register a new customer and immediately log in that customer.
  const register = async (formData) => {
    const result = await registerUser(formData);

    if (!result.success) {
      return result;
    }

    const loginResult = await loginUser({
      email: formData.email,
      password: formData.password,
    });

    if (!loginResult.success) {
      throw new Error("Account created, but automatic login failed. Please log in.");
    }

    setUser(loginResult.user);

    return {
      ...result,
      user: loginResult.user,
    };
  };

  // Log out and clear the authenticated session.
  const logout = () => {
    logoutUser();
    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
