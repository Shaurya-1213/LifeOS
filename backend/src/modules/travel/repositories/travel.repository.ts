import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Place, IPlace } from '../../../shared/models/Place';
import { Trip, ITrip } from '../models/Trip';
import { BucketPlace, IBucketPlace } from '../models/BucketPlace';
import { VisitedPlace, IVisitedPlace } from '../models/VisitedPlace';
import { Itinerary, IItinerary } from '../models/Itinerary';

export class PlaceRepository extends BaseRepository<IPlace> {
  constructor() {
    super(Place);
  }
}

export class TripRepository extends BaseRepository<ITrip> {
  constructor() {
    super(Trip);
  }
}

export class BucketPlaceRepository extends BaseRepository<IBucketPlace> {
  constructor() {
    super(BucketPlace);
  }
}

export class VisitedPlaceRepository extends BaseRepository<IVisitedPlace> {
  constructor() {
    super(VisitedPlace);
  }
}

export class ItineraryRepository extends BaseRepository<IItinerary> {
  constructor() {
    super(Itinerary);
  }
}
