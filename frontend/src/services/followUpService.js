import api from './api';

export const createFollowUp = (data) => api.post('/followups', data);
export const getFollowUpsByApplication = (applicationId) => api.get(`/followups/application/${applicationId}`);
export const updateFollowUp = (id, data) => api.put(`/followups/${id}`, data);
export const markCompleted = (id) => api.patch(`/followups/${id}/complete`);
export const deleteFollowUp = (id) => api.delete(`/followups/${id}`);
export const getUpcomingFollowUps = () => api.get('/followups/upcoming');
