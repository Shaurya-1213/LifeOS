import { apiClient } from '../../../core/api/client';
import { IRoutine, ITask, IEvent, IBirthday } from '../types/productivity';

export const productivityApi = {
  getAnalytics: async () => {
    const response = await apiClient.get<{ data: any }>('/productivity/analytics');
    return response.data.data;
  },

  // Routines
  getRoutines: async () => {
    const response = await apiClient.get<{ data: IRoutine[] }>('/productivity/routine');
    return response.data.data;
  },
  createRoutine: async (data: Partial<IRoutine>) => {
    const response = await apiClient.post<{ data: IRoutine }>('/productivity/routine', data);
    return response.data.data;
  },
  updateRoutine: async (id: string, data: Partial<IRoutine>) => {
    const response = await apiClient.put<{ data: IRoutine }>(`/productivity/routine/${id}`, data);
    return response.data.data;
  },
  deleteRoutine: async (id: string) => {
    await apiClient.delete(`/productivity/routine/${id}`);
  },

  // Tasks
  getTasks: async () => {
    const response = await apiClient.get<{ data: ITask[] }>('/productivity/tasks');
    return response.data.data;
  },
  createTask: async (data: Partial<ITask>) => {
    const response = await apiClient.post<{ data: ITask }>('/productivity/tasks', data);
    return response.data.data;
  },
  updateTask: async (id: string, data: Partial<ITask>) => {
    const response = await apiClient.put<{ data: ITask }>(`/productivity/tasks/${id}`, data);
    return response.data.data;
  },
  deleteTask: async (id: string) => {
    await apiClient.delete(`/productivity/tasks/${id}`);
  },

  // Events
  getEvents: async () => {
    const response = await apiClient.get<{ data: IEvent[] }>('/productivity/events');
    return response.data.data;
  },
  createEvent: async (data: Partial<IEvent>) => {
    const response = await apiClient.post<{ data: IEvent }>('/productivity/events', data);
    return response.data.data;
  },
  updateEvent: async (id: string, data: Partial<IEvent>) => {
    const response = await apiClient.put<{ data: IEvent }>(`/productivity/events/${id}`, data);
    return response.data.data;
  },
  deleteEvent: async (id: string) => {
    await apiClient.delete(`/productivity/events/${id}`);
  },

  // Birthdays
  getBirthdays: async () => {
    const response = await apiClient.get<{ data: IBirthday[] }>('/productivity/birthdays');
    return response.data.data;
  },
  createBirthday: async (data: Partial<IBirthday>) => {
    const response = await apiClient.post<{ data: IBirthday }>('/productivity/birthdays', data);
    return response.data.data;
  },
  updateBirthday: async (id: string, data: Partial<IBirthday>) => {
    const response = await apiClient.put<{ data: IBirthday }>(`/productivity/birthdays/${id}`, data);
    return response.data.data;
  },
  deleteBirthday: async (id: string) => {
    await apiClient.delete(`/productivity/birthdays/${id}`);
  }
};
