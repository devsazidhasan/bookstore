import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import * as authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('userToken');
        if (!token) {
          setLoading(false);
          return;
        }

        const { success, data } = await authService.getProfile();
        if (success) {
          setUser(data);
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem('userToken');
        }
      } catch (err) {
        console.error('Auth check failed', err);
        localStorage.removeItem('userToken');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setError('');
      setLoading(true);
      const { success, data, token, message } = await authService.login({ email, password });
      
      if (success && token) {
        localStorage.setItem('userToken', token);
        setUser(data);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        throw new Error(message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Failed to login');
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setError('');
      setLoading(true);
      const { success, message } = await authService.register(userData);
      
      if (success) {
        return { success: true };
      } else {
        throw new Error(message || 'Registration failed');
      }
    } catch (err) {
      setError(err.message || 'Failed to register');
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('userToken');
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login');
  };

  const requestPasswordReset = async (email) => {
    try {
      setLoading(true);
      const { success, message } = await authService.requestPasswordReset(email);
      
      if (success) {
        return { success: true };
      } else {
        setError(message || 'Failed to request password reset');
        return { success: false, message };
      }
    } catch (err) {
      console.error('Password reset request failed', err);
      const errorMessage = err.response?.data?.message || 'Failed to request password reset';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Reset password
  const resetPassword = async (token, newPassword) => {
    try {
      setError('');
      setLoading(true);
      const { success, message } = await authService.resetPassword(token, newPassword);
      
      if (success) {
        enqueueSnackbar('Password reset successful. Please login with your new password.', { variant: 'success' });
        navigate('/login');
      } else {
        setError(message || 'Failed to reset password');
        enqueueSnackbar(message || 'Failed to reset password', { variant: 'error' });
      }
    } catch (err) {
      console.error('Password reset error:', err);
      setError('An error occurred while resetting your password');
      enqueueSnackbar('An error occurred while resetting your password', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Update user profile
  const updateProfile = async (userData) => {
    try {
      setError('');
      setLoading(true);
      const { success, data, message } = await authService.updateProfile(userData);
      
      if (success && data) {
        setUser(prev => ({
          ...prev,
          ...data
        }));
        enqueueSnackbar('Profile updated successfully', { variant: 'success' });
        return { success: true };
      } else {
        setError(message || 'Failed to update profile');
        enqueueSnackbar(message || 'Failed to update profile', { variant: 'error' });
        return { success: false, message };
      }
    } catch (err) {
      console.error('Update profile error:', err);
      const errorMessage = err.response?.data?.message || 'An error occurred while updating your profile';
      setError(errorMessage);
      enqueueSnackbar(errorMessage, { variant: 'error' });
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Context value
  const value = {
    user,
    isAuthenticated,
    loading,
    error,
    register,
    login,
    logout,
    updateProfile,
    requestPasswordReset,
    resetPassword,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
