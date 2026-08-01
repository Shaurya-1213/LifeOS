import axios from 'axios';
import { 
  IPlace, ITrip, IBucketPlace, IVisitedPlace, IItinerary, ITravelDashboard 
} from '../types';

const BASE_URL = 'http://localhost:5000/api/v1/travel';

const client = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const travelApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: ITravelDashboard }>('/dashboard');
    return response.data.data;
  },
  
  getPlaces: async () => {
    const response = await client.get<{ data: IPlace[] }>('/place');
    return response.data.data;
  },
  createPlace: async (data: Partial<IPlace>) => {
    const response = await client.post<{ data: IPlace }>('/place', data);
    return response.data.data;
  },

  getTrips: async () => {
    const response = await client.get<{ data: ITrip[] }>('/trip');
    return response.data.data;
  },
  createTrip: async (data: Partial<ITrip>) => {
    const response = await client.post<{ data: ITrip }>('/trip', data);
    return response.data.data;
  },

  getBucketPlaces: async () => {
    const response = await client.get<{ data: IBucketPlace[] }>('/bucket');
    return response.data.data;
  },
  createBucketPlace: async (data: Partial<IBucketPlace>) => {
    const response = await client.post<{ data: IBucketPlace }>('/bucket', data);
    return response.data.data;
  },

  getVisitedPlaces: async () => {
    const response = await client.get<{ data: IVisitedPlace[] }>('/visited');
    return response.data.data;
  },
  createVisitedPlace: async (data: Partial<IVisitedPlace>) => {
    const response = await client.post<{ data: IVisitedPlace }>('/visited', data);
    return response.data.data;
  },

  getItineraries: async () => {
    const response = await client.get<{ data: IItinerary[] }>('/itinerary');
    return response.data.data;
  }
};
