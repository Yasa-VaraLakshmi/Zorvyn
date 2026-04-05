import api from './client';

export const fetchRecords = (params) => api.get('/records', { params });
export const createRecord = (payload) => api.post('/records', payload);
export const updateRecord = (id, payload) => api.put(`/records/${id}`, payload);
export const deleteRecord = (id) => api.delete(`/records/${id}`);
