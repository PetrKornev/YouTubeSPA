import axios from 'axios';

const authAPI = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const loginRequest = {
  login(payload) {
    return authAPI.post('/auth/login', payload);
  },
  registration(payload) {
    return authAPI.post('/users/registation', payload);
  },
};
