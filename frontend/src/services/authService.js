import api from './api';

export const authService = {
  login: async (pin) => {
    const { data } = await api.post('/auth/login', { pin });
    if (data.success) {
      localStorage.setItem('finance_token', data.data.token);
    }
    return data;
  },

  verify: async () => {
    const { data } = await api.get('/auth/verify');
    return data;
  },

  changePin: async (currentPin, newPin) => {
    const { data } = await api.post('/auth/change-pin', { currentPin, newPin });
    return data;
  },

  logout: () => {
    localStorage.removeItem('finance_token');
    window.location.href = '/login';
  },
};
