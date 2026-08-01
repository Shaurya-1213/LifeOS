import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import {
  PlaceService,
  TripService,
  BucketPlaceService,
  VisitedPlaceService,
  ItineraryService,
  TravelDashboardService
} from '../services/travel.service';
import { IPlace } from '../../../shared/models/Place';
import { ITrip } from '../models/Trip';
import { IBucketPlace } from '../models/BucketPlace';
import { IVisitedPlace } from '../models/VisitedPlace';
import { IItinerary } from '../models/Itinerary';

export class PlaceController extends BaseController<IPlace> {
  constructor(protected readonly placeService: PlaceService) {
    super(placeService);
  }
}

export class TripController extends BaseController<ITrip> {
  constructor(protected readonly tripService: TripService) {
    super(tripService);
  }
}

export class BucketPlaceController extends BaseController<IBucketPlace> {
  constructor(protected readonly bucketPlaceService: BucketPlaceService) {
    super(bucketPlaceService);
  }
}

export class VisitedPlaceController extends BaseController<IVisitedPlace> {
  constructor(protected readonly visitedPlaceService: VisitedPlaceService) {
    super(visitedPlaceService);
  }
}

export class ItineraryController extends BaseController<IItinerary> {
  constructor(protected readonly itineraryService: ItineraryService) {
    super(itineraryService);
  }
}

export class TravelDashboardController {
  constructor(private dashboardService: TravelDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
