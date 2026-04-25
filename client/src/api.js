import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const runSimulation = async (parameters) => {
  const response = await api.post('/simulations', parameters);
  return response.data;
};

export const getHistory = async () => {
  const response = await api.get('/simulations');
  return response.data;
};

export default api;
