import api from './api';

export const getApplications = () => api.get('/applications');
export const getApplicationById = (id) => api.get(`/applications/${id}`);
export const addApplication = (data) => api.post('/applications', data);
export const updateApplication = (id, data) => api.put(`/applications/${id}`, data);
export const deleteApplication = (id) => api.delete(`/applications/${id}`);
export const updateStatus = (id, status) => api.patch(`/applications/${id}/status`, { status });
export const searchByCompany = (company) => api.get(`/applications/search?company=${company}`);
export const filterByStatus = (status) => api.get(`/applications/filter?status=${status}`);
