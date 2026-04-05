import api from './client';

export const fetchUsers = () => api.get('/users');
export const updateUserRole = (id, role) => api.patch(`/users/${id}/role`, { role });
export const updateUserStatus = (id, status) => api.patch(`/users/${id}/status`, { status });
