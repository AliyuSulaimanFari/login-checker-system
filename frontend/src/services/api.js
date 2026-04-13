import axios from 'axios';

// Create axios instance with proper config
const api = axios.create({
  headers: {
    'Content-Type': 'application/json'
  }
});

// Function to set base URL with CORS headers
export const setBaseURL = (url) => {
  api.defaults.baseURL = url;
};

export default api;