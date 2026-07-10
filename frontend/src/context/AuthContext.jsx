import { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('finance_token');
      if (token) {
        try {
          await authService.verify();
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Auth verification failed', error);
          localStorage.removeItem('finance_token');
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (pin) => {
    try {
      const res = await authService.login(pin);
      if (res.success) {
        setIsAuthenticated(true);
        return { success: true };
      }
      return { success: false, message: res.message };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Terjadi kesalahan saat login' 
      };
    }
  };

  const logout = () => {
    authService.logout();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
