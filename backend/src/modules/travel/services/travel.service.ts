import { BaseService } from '../../../shared/services/BaseService';
import { 
  PlaceRepository, 
  TripRepository, 
  BucketPlaceRepository, 
  VisitedPlaceRepository, 
  ItineraryRepository 
} from '../repositories/travel.repository';
import { IPlace } from '../../../shared/models/Place';
import { ITrip } from '../models/Trip';
import { IBucketPlace } from '../models/BucketPlace';
import { IVisitedPlace } from '../models/VisitedPlace';
import { IItinerary } from '../models/Itinerary';
import { ITimelineProvider, ITimelineEvent, TimelineAggregationService } from '../../../shared/services/TimelineAggregationService';
import { TripStatus } from '../../../shared/constants/TravelEnums';

export class PlaceService extends BaseService<IPlace> {
  constructor(protected readonly repo: PlaceRepository) {
    super(repo);
  }
}

export class TripService extends BaseService<ITrip> {
  constructor(protected readonly repo: TripRepository) {
    super(repo);
  }
}

export class BucketPlaceService extends BaseService<IBucketPlace> {
  constructor(protected readonly repo: BucketPlaceRepository) {
    super(repo);
  }
}

export class VisitedPlaceService extends BaseService<IVisitedPlace> {
  constructor(protected readonly repo: VisitedPlaceRepository) {
    super(repo);
  }
}

export class ItineraryService extends BaseService<IItinerary> {
  constructor(protected readonly repo: ItineraryRepository) {
    super(repo);
  }
}

// --- Timeline Providers ---

export class TravelTimelineProvider implements ITimelineProvider {
  constructor(
    private tripRepo: TripRepository,
    private visitedPlaceRepo: VisitedPlaceRepository,
    private bucketPlaceRepo: BucketPlaceRepository
  ) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter: any = { createdBy: userId, isDeleted: false };
    
    // Fetch Trips (Started and Ended)
    const trips = await this.tripRepo.findAll(filter);
    
    // Fetch Visited Places
    const visitedPlaces = await this.visitedPlaceRepo.findAll(filter);

    // Fetch Bucket Places (Completed)
    const bucketPlaces = await this.bucketPlaceRepo.findAll({ ...filter, visited: true });

    const events: ITimelineEvent[] = [];

    trips.forEach(trip => {
      if (trip.startDate) {
        events.push({
          id: `${trip._id}_start`,
          type: 'Travel',
          title: `Started Trip: ${trip.title}`,
          date: trip.startDate,
          description: trip.description,
          imageUrl: trip.coverImage,
          meta: { action: 'Trip Started' }
        });
      }
      if (trip.endDate && trip.status === TripStatus.Completed) {
        events.push({
          id: `${trip._id}_end`,
          type: 'Travel',
          title: `Completed Trip: ${trip.title}`,
          date: trip.endDate,
          imageUrl: trip.coverImage,
          meta: { action: 'Trip Ended' }
        });
      }
    });

    visitedPlaces.forEach(vp => {
      events.push({
        id: vp._id.toString(),
        type: 'Travel',
        title: `Visited a Place`,
        date: vp.visitDate,
        description: vp.review,
        imageUrl: vp.photos?.[0],
        meta: { action: 'Place Visited' }
      });
    });

    bucketPlaces.forEach(bp => {
      if (bp.completedDate) {
        events.push({
          id: bp._id.toString(),
          type: 'Travel',
          title: `Completed Bucket List Place`,
          date: bp.completedDate,
          meta: { action: 'Bucket Completed' }
        });
      }
    });

    // Apply date filtering post-aggregation for simplicity in this mockup
    return events.filter(e => {
      if (startDate && e.date < startDate) return false;
      if (endDate && e.date > endDate) return false;
      return true;
    });
  }
}

// --- Dashboard Service ---

export class TravelDashboardService {
  constructor(
    private tripRepo: TripRepository,
    private placeRepo: PlaceRepository,
    private bucketPlaceRepo: BucketPlaceRepository,
    private visitedPlaceRepo: VisitedPlaceRepository,
    private timelineService: TimelineAggregationService
  ) {}

  async getDashboardSummary(userId: string) {
    const userFilter = { createdBy: userId, isDeleted: false };

    const [
      trips,
      places,
      bucketPlaces,
      visitedPlaces,
      timelinePreview
    ] = await Promise.all([
      this.tripRepo.findAll(userFilter),
      this.placeRepo.findAll(userFilter),
      this.bucketPlaceRepo.findAll(userFilter),
      this.visitedPlaceRepo.findAll(userFilter),
      this.timelineService.getTimeline(userId).then(events => events.slice(0, 10))
    ]);

    // Data parsing
    const upcomingTrips = trips.filter(t => t.status === TripStatus.Upcoming);
    const currentTrip = trips.find(t => t.status === TripStatus.Ongoing);
    const recentTrips = [...trips].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 5);
    
    // Extrapolating places
    const visitedPlacesData = visitedPlaces.map(vp => {
      // In a real query, we would populate vp.place
      const p = places.find(place => place._id.toString() === vp.place.toString());
      return { ...vp, placeObj: p };
    });

    const countriesVisited = new Set(visitedPlacesData.map(vp => vp.placeObj?.country).filter(Boolean)).size;
    const citiesVisited = new Set(visitedPlacesData.map(vp => vp.placeObj?.city).filter(Boolean)).size;
    
    let totalEstimatedBudget = 0;
    let totalActualExpense = 0;
    let maxTripLength = 0;
    let minTripLength = Infinity;
    let totalTravelDays = 0;

    trips.forEach(trip => {
      if (trip.estimatedBudget) totalEstimatedBudget += trip.estimatedBudget;
      if (trip.actualExpense) totalActualExpense += trip.actualExpense;

      if (trip.startDate && trip.endDate) {
        const days = Math.ceil((trip.endDate.getTime() - trip.startDate.getTime()) / (1000 * 60 * 60 * 24));
        if (days > maxTripLength) maxTripLength = days;
        if (days < minTripLength) minTripLength = days;
        totalTravelDays += days;
      }
    });

    if (minTripLength === Infinity) minTripLength = 0;

    const completedTripsCount = trips.filter(t => t.status === TripStatus.Completed).length;
    const averageTripCost = completedTripsCount > 0 ? (totalActualExpense / completedTripsCount) : 0;
    
    const favoritePlaces = places.filter(p => p.favorite);
    const completedBucketCount = bucketPlaces.filter(bp => bp.visited).length;

    // Determine favorites (Mock calculation)
    const favoriteCountry = 'Japan';
    const favoriteCity = 'Tokyo';

    const currentYear = new Date().getFullYear();
    const visitedThisYear = visitedPlaces.filter(vp => new Date(vp.visitDate).getFullYear() === currentYear).length;

    return {
      upcomingTrips,
      currentTrip,
      countriesVisited,
      statesVisited: 0, // Mock
      citiesVisited,
      placesCount: places.length,
      tripsCount: trips.length,
      estimatedBudget: totalEstimatedBudget,
      actualExpense: totalActualExpense,
      averageTripCost,
      longestTrip: maxTripLength,
      shortestTrip: minTripLength,
      favoriteCountry,
      favoriteCity,
      visitedThisYear,
      bucketCompletion: bucketPlaces.length > 0 ? (completedBucketCount / bucketPlaces.length) * 100 : 0,
      travelDays: totalTravelDays,
      bucketListCount: bucketPlaces.length,
      visitedPlacesCount: visitedPlaces.length,
      recentTrips,
      timelinePreview,
      favoritePlaces
    };
  }
}
