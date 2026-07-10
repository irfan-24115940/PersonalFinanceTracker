import api from './api';

export const analyticsService = {
  getAnalyticsData: async (month, year) => {
    const { data } = await api.get('/analytics', { params: { month, year } });
    return data;
  }
};
