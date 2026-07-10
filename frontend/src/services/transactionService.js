import api from './api';

export const transactionService = {
  getAll: async (params) => {
    const { data } = await api.get('/transactions', { params });
    return data;
  },

  getSummary: async () => {
    const { data } = await api.get('/transactions/summary');
    return data;
  },

  getWeeklyData: async () => {
    const { data } = await api.get('/transactions/weekly');
    return data;
  },

  getMonthlyData: async () => {
    const { data } = await api.get('/transactions/monthly');
    return data;
  },

  create: async (transactionData) => {
    const { data } = await api.post('/transactions', transactionData);
    return data;
  },

  update: async (id, transactionData) => {
    const { data } = await api.put(`/transactions/${id}`, transactionData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/transactions/${id}`);
    return data;
  },
};
