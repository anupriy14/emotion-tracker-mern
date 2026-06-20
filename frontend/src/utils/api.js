import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true,
});

// Attach token from localStorage to outgoing requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');  
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const getEntries = () => API.get('/entries').then(r => {
  console.log("getEntries payload:", r.data);
  return r.data; 
});
export const getEntry = (id) => API.get(`/entries/${id}`).then(r => r.data);
export const createEntry = (data) => API.post('/entries', data).then(r => r.data);
export const deleteEntry = (id) => API.delete(`/entries/${id}`).then(r => r.data);
export const getStats = () => API.get('/entries/stats').then(r => r.data);