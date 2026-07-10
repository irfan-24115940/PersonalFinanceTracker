import api from './api';

export const savingsService = {
  getAll: async () => {
    const { data } = await api.get('/savings');
    return data;
  },

  create: async (savingsData) => {
    const { data } = await api.post('/savings', savingsData);
    return data;
  },

  update: async (id, savingsData) => {
    const { data } = await api.put(`/savings/${id}`, savingsData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/savings/${id}`);
    return data;
  },
};
