import api from './client';

export const fetchSummary = () => api.get('/dashboard/summary');
