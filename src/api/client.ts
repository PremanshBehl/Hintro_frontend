import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://mock-backend-hintro.vercel.app',
  headers: {
    'Content-Type': 'application/json',
  },
});
