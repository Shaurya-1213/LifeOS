import axios from 'axios';
import { IRoutine, ITask, IEvent, IBirthday } from '../types/productivity';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  withCredentials: true,
});

export const productivityApi = {
  getAnalytics: async () => {
    const response = await api.get('/productivity/analytics');
    return response.data.data;
  },

  // Routines
  getRoutines: async () => {
    const response = await api.get('/productivity/routine');
    return response.data.data as IRoutine[];
  },
  createRoutine: async (data: Partial<IRoutine>) => {
    const response = await api.post('/productivity/routine', data);
    return response.data.data as IRoutine;
  },
  updateRoutine: async (id: string, data: Partial<IRoutine>) => {
    const response = await api.put(`/productivity/routine/${id}`, data);
    return response.data.data as IRoutine;
  },
  deleteRoutine: async (id: string) => {
    await api.delete(`/productivity/routine/${id}`);
  },

  // Tasks
  getTasks: async () => {
    const response = await api.get('/productivity/tasks');
    return response.data.data as ITask[];
  },
  createTask: async (data: Partial<ITask>) => {
    const response = await api.post('/productivity/tasks', data);
    return response.data.data as ITask;
  },
  updateTask: async (id: string, data: Partial<ITask>) => {
    const response = await api.put(`/productivity/tasks/${id}`, data);
    return response.data.data as ITask;
  },
  deleteTask: async (id: string) => {
    await api.delete(`/productivity/tasks/${id}`);
  },

  // Events
  getEvents: async () => {
    const response = await api.get('/productivity/events');
    return response.data.data as IEvent[];
  },
  createEvent: async (data: Partial<IEvent>) => {
    const response = await api.post('/productivity/events', data);
    return response.data.data as IEvent;
  },
  updateEvent: async (id: string, data: Partial<IEvent>) => {
    const response = await api.put(`/productivity/events/${id}`, data);
    return response.data.data as IEvent;
  },
  deleteEvent: async (id: string) => {
    await api.delete(`/productivity/events/${id}`);
  },

  // Birthdays
  getBirthdays: async () => {
    const response = await api.get('/productivity/birthdays');
    return response.data.data as IBirthday[];
  },
  createBirthday: async (data: Partial<IBirthday>) => {
    const response = await api.post('/productivity/birthdays', data);
    return response.data.data as IBirthday;
  },
  updateBirthday: async (id: string, data: Partial<IBirthday>) => {
    const response = await api.put(`/productivity/birthdays/${id}`, data);
    return response.data.data as IBirthday;
  },
  deleteBirthday: async (id: string) => {
    await api.delete(`/productivity/birthdays/${id}`);
  }
};
