import { authAPI } from '../utils/api';

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise<{success: boolean, data?: Object, message?: string}>}
 */
export const register = async (userData) => {
  try {
    const response = await authAPI.register(userData);
    return { 
      success: true, 
      data: response.data,
      message: 'Registration successful! Please log in.'
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Registration failed. Please try again.',
      error: error.response?.data
    };
  }
};

/**
 * Login user
 * @param {Object} credentials - User credentials {email, password}
 * @returns {Promise<{success: boolean, data?: Object, token?: string, message?: string}>}
 */
export const login = async ({ email, password }) => {
  try {
    const response = await authAPI.login({ email, password });
    return { 
      success: true, 
      data: response.data.user,
      token: response.data.token,
      message: 'Login successful!'
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Invalid email or password',
      error: error.response?.data
    };
  }
};

/**
 * Get current user's profile
 * @returns {Promise<{success: boolean, data?: Object, message?: string}>}
 */
export const getProfile = async () => {
  try {
    const response = await authAPI.getProfile();
    return { 
      success: true, 
      data: response.data,
      message: 'Profile loaded successfully'
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to load profile',
      error: error.response?.data
    };
  }
};

/**
 * Update user profile
 * @param {Object} userData - Updated user data
 * @returns {Promise<{success: boolean, data?: Object, message?: string}>}
 */
export const updateProfile = async (userData) => {
  try {
    const response = await authAPI.updateProfile(userData);
    return { 
      success: true, 
      data: response.data,
      message: 'Profile updated successfully!'
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to update profile',
      error: error.response?.data
    };
  }
};

/**
 * Request password reset
 * @param {string} email - User's email address
 * @returns {Promise<{success: boolean, message?: string}>}
 */
/**
 * Request password reset
 * @param {string} email - User's email address
 * @returns {Promise<{success: boolean, message?: string}>}
 */
export const requestPasswordReset = async (email) => {
  try {
    await authAPI.requestPasswordReset({ email });
    return { 
      success: true, 
      message: 'Password reset link has been sent to your email.'
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to send reset email. Please try again.'
    };
  }
};

/**
 * Reset user's password using a reset token
 * @param {string} token - Password reset token
 * @param {string} newPassword - New password
 * @returns {Promise<{success: boolean, message?: string}>}
 */
export const resetPassword = async (token, newPassword) => {
  try {
    await authAPI.resetPassword({ token, newPassword });
    return { 
      success: true,
      message: 'Your password has been reset successfully. You can now log in with your new password.'
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to reset password',
    };
  }
};

/**
 * Logout user and clear authentication data
 * @returns {Promise<{success: boolean, message?: string}>}
 */
export const logout = async () => {
  try {
    // Clear the authentication token from local storage
    localStorage.removeItem('userToken');
    
    // Clear any other user-related data if needed
    // localStorage.removeItem('userData');
    
    return {
      success: true,
      message: 'You have been successfully logged out.'
    };
  } catch (error) {
    console.error('Logout error:', error);
    return {
      success: false,
      message: 'An error occurred during logout. Please try again.'
    };
  }
};
