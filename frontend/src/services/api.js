import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchCandidates = () => api.get('/candidates');
export const createCandidate = (payload) => api.post('/candidates', payload);
export const fetchMatches = (payload) => api.post('/match', payload);
export const fetchAIShortlist = (payload) => api.post('/ai/shortlist', payload);

export default api;
