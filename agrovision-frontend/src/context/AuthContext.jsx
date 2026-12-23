import React, { createContext, useState, useEffect, useContext } from 'react';
import { login as loginService, signup as signupService } from '../services/auth';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          setUser(decoded);
        } else {
          localStorage.removeItem('token');
        }
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await loginService(email, password);
      if (response.token) {
        const decoded = jwtDecode(response.token);
        setUser(decoded);
        toast.success('Login successful!');
      } else {
        throw new Error('No token received');
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.error ||
        (!error.response
          ? 'Cannot reach the server. It may be waking up from sleep—please wait a moment and try again.'
          : 'Login failed. Please check your credentials.');
      toast.error(errorMessage);
      throw error;
    }
  };

  const signup = async (username, email, password) => {
    try {
      const response = await signupService(username, email, password);
      if (response.token) {
        const decoded = jwtDecode(response.token);
        setUser(decoded);
        toast.success('Account created successfully!');
        return response;
      } else {
        throw new Error('No token received');
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.error ||
        (!error.response
          ? 'Cannot reach the server. It may be waking up from sleep—please wait a moment and try again.'
          : 'Signup failed. Please try again.');
      toast.error(errorMessage);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.info('Logged out successfully!');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    signup,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};