import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: `${API_URL}/api`,
});


export const runSimulation = async (parameters) => {
  const response = await api.post('/simulations', parameters);
  return response.data;
};

export const getHistory = async () => {
  const response = await api.get('/simulations');
  return response.data;
};

