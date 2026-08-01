import { ITravelCompanion } from '../api/hooks'; // Will define types here or directly
export enum PlaceType {
  Accommodation = 'Accommodation',
  Restaurant = 'Restaurant',
  Attraction = 'Attraction',
  Airport = 'Airport',
  Station = 'Station',
  Activity = 'Activity',
  City = 'City',
  Country = 'Country',
  Other = 'Other'
}

export enum TripStatus {
  Planning = 'Planning',
  Upcoming = 'Upcoming',
  Ongoing = 'Ongoing',
  Completed = 'Completed',
  Cancelled = 'Cancelled'
}

export interface IGeoLocation {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
  timestamp?: string;
}

export interface IPlace {
  _id: string;
  name: string;
  type: PlaceType;
  country?: string;
  state?: string;
  city?: string;
  address?: string;
  geoLocation?: IGeoLocation;
  website?: string;
  phone?: string;
  rating?: number;
  coverImage?: string;
  attachments?: string[];
  notes?: string;
  tags?: string[];
  favorite: boolean;
  openingHours?: string;
  entryFee?: number;
  contact?: string;
  averageRating?: number;
  reviews?: string[];
}

export interface ITravelCompanionType {
  person: string;
  role?: string;
  notes?: string;
}

export interface ITrip {
  _id: string;
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  status: TripStatus;
  places?: string[];
  travelCompanions?: ITravelCompanionType[];
  estimatedBudget?: number;
  actualExpense?: number;
  currency?: string;
  expenses?: string[];
  memories?: string[];
  attachments?: string[];
  coverImage?: string;
  favorite: boolean;
  notes?: string;
  aiMetadata?: any;
}

export interface IBucketPlace {
  _id: string;
  place: string;
  priority: number;
  reason?: string;
  plannedYear?: number;
  visited: boolean;
  dreamLevel: number;
  completedDate?: string;
}

export interface IVisitedPlace {
  _id: string;
  place: string;
  visitDate: string;
  rating?: number;
  review?: string;
  favorite: boolean;
  photos?: string[];
  people?: string[];
  expenses?: string[];
  memories?: string[];
  visitCount: number;
}

export interface IItinerary {
  _id: string;
  trip: string;
  day: number;
  title: string;
  startTime?: string;
  endTime?: string;
  place?: string;
  activities?: string[];
  notes?: string;
}

export interface ITravelDashboard {
  upcomingTrips: ITrip[];
  currentTrip?: ITrip;
  countriesVisited: number;
  statesVisited: number;
  citiesVisited: number;
  placesCount: number;
  tripsCount: number;
  estimatedBudget: number;
  actualExpense: number;
  averageTripCost: number;
  longestTrip: number;
  shortestTrip: number;
  favoriteCountry: string;
  favoriteCity: string;
  visitedThisYear: number;
  bucketCompletion: number;
  travelDays: number;
  bucketListCount: number;
  visitedPlacesCount: number;
  recentTrips: ITrip[];
  timelinePreview: any[];
  favoritePlaces: IPlace[];
}
