import api from './api';

export const reportService = {
  getReportData: async (params) => {
    const { data } = await api.get('/reports', { params });
    return data;
  }
};
