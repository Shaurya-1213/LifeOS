import axios from 'axios';
import { 
  IPerson,
  IDoctor,
  IHospital,
  IMedicalRecord,
  IRelationship,
  IEmergencyContact,
  IInsurance,
  IHealthDashboard
} from '../types';

import { apiClient } from '../../../core/api/client';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/personal${url}`),
  post: <T>(url: string, data?: any, config?: any) => apiClient.post<T>(`/personal${url}`, data, config),
  put: <T>(url: string, data?: any, config?: any) => apiClient.put<T>(`/personal${url}`, data, config),
  delete: <T>(url: string) => apiClient.delete<T>(`/personal${url}`),
};

export const personalApi = {
  // Dashboard
  getDashboard: async () => {
    const response = await client.get<{ data: IHealthDashboard }>('/dashboard');
    return response.data.data;
  },

  // Person
  getPersons: async () => {
    const response = await client.get<{ data: IPerson[] }>('/person');
    return response.data.data;
  },
  getPersonById: async (id: string) => {
    const response = await client.get<{ data: IPerson }>(`/person/${id}`);
    return response.data.data;
  },
  createPerson: async (data: Partial<IPerson>) => {
    const response = await client.post<{ data: IPerson }>('/person', data);
    return response.data.data;
  },
  updatePerson: async (id: string, data: Partial<IPerson>) => {
    const response = await client.put<{ data: IPerson }>(`/person/${id}`, data);
    return response.data.data;
  },
  deletePerson: async (id: string) => {
    const response = await client.delete(`/person/${id}`);
    return response.data;
  },

  // Doctor
  getDoctors: async () => {
    const response = await client.get<{ data: IDoctor[] }>('/doctor');
    return response.data.data;
  },
  createDoctor: async (data: Partial<IDoctor>) => {
    const response = await client.post<{ data: IDoctor }>('/doctor', data);
    return response.data.data;
  },
  updateDoctor: async (id: string, data: Partial<IDoctor>) => {
    const response = await client.put<{ data: IDoctor }>(`/doctor/${id}`, data);
    return response.data.data;
  },
  deleteDoctor: async (id: string) => {
    const response = await client.delete(`/doctor/${id}`);
    return response.data;
  },

  // Hospital
  getHospitals: async () => {
    const response = await client.get<{ data: IHospital[] }>('/hospital');
    return response.data.data;
  },
  createHospital: async (data: Partial<IHospital>) => {
    const response = await client.post<{ data: IHospital }>('/hospital', data);
    return response.data.data;
  },
  updateHospital: async (id: string, data: Partial<IHospital>) => {
    const response = await client.put<{ data: IHospital }>(`/hospital/${id}`, data);
    return response.data.data;
  },
  deleteHospital: async (id: string) => {
    const response = await client.delete(`/hospital/${id}`);
    return response.data;
  },

  // Medical Record
  getMedicalRecords: async () => {
    const response = await client.get<{ data: IMedicalRecord[] }>('/medical');
    return response.data.data;
  },
  getMedicalRecordById: async (id: string) => {
    const response = await client.get<{ data: IMedicalRecord }>(`/medical/${id}`);
    return response.data.data;
  },
  createMedicalRecord: async (data: Partial<IMedicalRecord>) => {
    const response = await client.post<{ data: IMedicalRecord }>('/medical', data);
    return response.data.data;
  },
  updateMedicalRecord: async (id: string, data: Partial<IMedicalRecord>) => {
    const response = await client.put<{ data: IMedicalRecord }>(`/medical/${id}`, data);
    return response.data.data;
  },
  deleteMedicalRecord: async (id: string) => {
    const response = await client.delete(`/medical/${id}`);
    return response.data;
  },

  // Relationship
  getRelationships: async () => {
    const response = await client.get<{ data: IRelationship[] }>('/relationship');
    return response.data.data;
  },
  createRelationship: async (data: Partial<IRelationship>) => {
    const response = await client.post<{ data: IRelationship }>('/relationship', data);
    return response.data.data;
  },
  updateRelationship: async (id: string, data: Partial<IRelationship>) => {
    const response = await client.put<{ data: IRelationship }>(`/relationship/${id}`, data);
    return response.data.data;
  },
  deleteRelationship: async (id: string) => {
    const response = await client.delete(`/relationship/${id}`);
    return response.data;
  },

  // Emergency Contact
  getEmergencyContacts: async () => {
    const response = await client.get<{ data: IEmergencyContact[] }>('/emergency-contact');
    return response.data.data;
  },
  createEmergencyContact: async (data: Partial<IEmergencyContact>) => {
    const response = await client.post<{ data: IEmergencyContact }>('/emergency-contact', data);
    return response.data.data;
  },
  updateEmergencyContact: async (id: string, data: Partial<IEmergencyContact>) => {
    const response = await client.put<{ data: IEmergencyContact }>(`/emergency-contact/${id}`, data);
    return response.data.data;
  },
  deleteEmergencyContact: async (id: string) => {
    const response = await client.delete(`/emergency-contact/${id}`);
    return response.data;
  },

  // Insurance
  getInsurances: async () => {
    const response = await client.get<{ data: IInsurance[] }>('/insurance');
    return response.data.data;
  },
  createInsurance: async (data: Partial<IInsurance>) => {
    const response = await client.post<{ data: IInsurance }>('/insurance', data);
    return response.data.data;
  },
  updateInsurance: async (id: string, data: Partial<IInsurance>) => {
    const response = await client.put<{ data: IInsurance }>(`/insurance/${id}`, data);
    return response.data.data;
  },
  deleteInsurance: async (id: string) => {
    const response = await client.delete(`/insurance/${id}`);
    return response.data;
  },
};
