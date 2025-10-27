import { booksAPI } from '../utils/api';

export const getAllBooks = async (params = {}) => {
  try {
    const response = await booksAPI.getAllBooks(params);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to fetch books',
    };
  }
};

export const getBookById = async (id) => {
  try {
    const response = await booksAPI.getBookById(id);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to fetch book details',
    };
  }
};

export const createBook = async (bookData) => {
  try {
    const response = await booksAPI.createBook(bookData);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to create book',
    };
  }
};

export const updateBook = async (id, bookData) => {
  try {
    const response = await booksAPI.updateBook(id, bookData);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to update book',
    };
  }
};

export const deleteBook = async (id) => {
  try {
    await booksAPI.deleteBook(id);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to delete book',
    };
  }
};

export const searchBooks = async (query) => {
  try {
    const response = await booksAPI.searchBooks({ q: query });
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to search books',
    };
  }
};
