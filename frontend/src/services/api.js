import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getChecklists = async () => {
  const response = await api.get('/checklists');
  return response.data;
};

export const getChecklist = async (id) => {
  const response = await api.get(`/checklists/${id}`);
  return response.data;
};

export const createChecklist = async (checklistData) => {
  const response = await api.post('/checklists', checklistData);
  return response.data;
};

export const updateChecklist = async (id, checklistData) => {
  const response = await api.put(`/checklists/${id}`, checklistData);
  return response.data;
};

export const deleteChecklist = async (id) => {
  await api.delete(`/checklists/${id}`);
};

export const updateCheckItem = async (checklistId, checkId, checkData) => {
  const response = await api.patch(`/checklists/${checklistId}/checks/${checkId}`, checkData);
  return response.data;
};

export default api;

