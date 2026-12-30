import api from './api';

export const sendMessage = (message) =>
  api.post('/chat', { message }).then((res) => res.data.reply);
