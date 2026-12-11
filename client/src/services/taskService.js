import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

function extractErrorMessage(error) {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.code === 'ECONNABORTED') {
    return 'Request timed out. Please check your connection.';
  }
  if (!error.response) {
    return 'Unable to reach the server. Please ensure the backend is running.';
  }
  return 'An unexpected error occurred.';
}

export const taskService = {
  async getTasks(params = {}) {
    try {
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, value]) => value !== '' && value !== undefined)
      );
      const response = await apiClient.get('/tasks', { params: cleanParams });
      return response.data.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error), { cause: error });
    }
  },

  async getTaskStats() {
    try {
      const response = await apiClient.get('/tasks/stats');
      return response.data.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error), { cause: error });
    }
  },

  async createTask(payload) {
    try {
      const response = await apiClient.post('/tasks', payload);
      return response.data.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error), { cause: error });
    }
  },

  async updateTask(id, payload) {
    try {
      const response = await apiClient.put(`/tasks/${id}`, payload);
      return response.data.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error), { cause: error });
    }
  },

  async deleteTask(id) {
    try {
      const response = await apiClient.delete(`/tasks/${id}`);
      return response.data.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error), { cause: error });
    }
  },
};
