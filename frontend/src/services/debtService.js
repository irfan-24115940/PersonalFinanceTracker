import api from './api';

export const debtService = {
  getAll: async (params) => {
    const { data } = await api.get('/debts', { params });
    return data;
  },

  getSummary: async () => {
    const { data } = await api.get('/debts/summary');
    return data;
  },

  create: async (debtData) => {
    const { data } = await api.post('/debts', debtData);
    return data;
  },

  update: async (id, debtData) => {
    const { data } = await api.put(`/debts/${id}`, debtData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/debts/${id}`);
    return data;
  },
};
