import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      
      // Check if login was successful (userId > 0 means success)
      if (response.userId && response.userId > 0) {
        const userData = {
          userId: response.userId,
          name: response.name,
          email: response.email
        };
        
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      } else {
        return { 
          success: false, 
          error: response.message || 'Login failed'
        };
      }
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || error.response?.data?.title || 'Login failed. Please check your credentials.'
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await authAPI.register({ name, email, password });
      
      // Check if registration was successful (userId > 0 means success)
      if (response.userId && response.userId > 0) {
        const userData = {
          userId: response.userId,
          name: response.name,
          email: response.email
        };
        
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      } else {
        return { 
          success: false, 
          error: response.message || 'Registration failed'
        };
      }
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || error.response?.data?.title || 'Registration failed. Please try again.'
      };
    }
  };

  const logout = () => {
    authAPI.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
