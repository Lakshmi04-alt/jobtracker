import api from './api';

export const scheduleInterview = (data) => api.post('/interviews', data);
export const getInterviewsByApplication = (applicationId) => api.get(`/interviews/application/${applicationId}`);
export const getInterviewById = (id) => api.get(`/interviews/${id}`);
export const updateInterview = (id, data) => api.put(`/interviews/${id}`, data);
export const deleteInterview = (id) => api.delete(`/interviews/${id}`);
