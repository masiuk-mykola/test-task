import axios from 'axios';

/**
 * Pre-configured Axios instance. Base URL comes from the VITE_API_URL env var
 * (see .env / .env.example), e.g. https://66b1f8e71ca8ad33d4f5f63e.mockapi.io
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});
