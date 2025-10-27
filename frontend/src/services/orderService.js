import { ordersAPI } from '../utils/api';

export const createOrder = async (orderData) => {
  try {
    const response = await ordersAPI.createOrder(orderData);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to create order',
    };
  }
};

export const getAllOrders = async () => {
  try {
    const response = await ordersAPI.getAllOrders();
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to fetch orders',
    };
  }
};

export const getOrderById = async (id) => {
  try {
    const response = await ordersAPI.getOrderById(id);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to fetch order details',
    };
  }
};

export const updateOrderStatus = async (id, status) => {
  try {
    const response = await ordersAPI.updateOrderStatus(id, { status });
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to update order status',
    };
  }
};

export const getUserOrders = async (userId) => {
  try {
    const response = await ordersAPI.getUserOrders(userId);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to fetch user orders',
    };
  }
};
