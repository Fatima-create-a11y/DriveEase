import { createContext, useState, useEffect } from "react";
import { loginUser, registerUser, logoutUser } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the demo login when the application opens.
  useEffect(() => {
    const savedUser = localStorage.getItem("driveeaseDemoUser");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("driveeaseDemoUser");
      }
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (formData) => {
    const result = await loginUser(formData);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  // Registration function
  const register = async (formData) => {
    const result = await registerUser(formData);
    if (result.success) {
      const loginResult = await loginUser({
        email: formData.email,
        password: formData.password
      });
      setUser(loginResult.user);
    }
    return result;
  };

  // Logout function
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
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}