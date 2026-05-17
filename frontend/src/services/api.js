import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchCandidates = () => api.get('/candidates');
export const createCandidate = (payload) => api.post('/candidates', payload);
export const fetchMatches = (payload) => api.post('/match', payload);
export const fetchAIShortlist = (payload) => api.post('/ai/shortlist', payload);

export default api;
