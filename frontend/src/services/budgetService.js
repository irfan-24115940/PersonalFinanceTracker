import api from './api';

export const budgetService = {
  getAll: async (month, year) => {
    const { data } = await api.get('/budgets', { params: { month, year } });
    return data;
  },

  create: async (budgetData) => {
    const { data } = await api.post('/budgets', budgetData);
    return data;
  },

  update: async (id, budgetData) => {
    const { data } = await api.put(`/budgets/${id}`, budgetData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/budgets/${id}`);
    return data;
  },
};
