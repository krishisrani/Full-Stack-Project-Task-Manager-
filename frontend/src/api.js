import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000'
});

export const getTasks = () => api.get('/tasks').then(res => res.data);
export const createTask = (title) => api.post('/tasks', { title }).then(res => res.data);
export const updateTaskStatus = (id, completed) => api.patch(`/tasks/${id}`, { completed }).then(res => res.data);
export const updateTaskTitle = (id, title) => api.patch(`/tasks/${id}`, { title }).then(res => res.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
