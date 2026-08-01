import { BaseService } from '../../../shared/services/BaseService';
import {
  CuisineRepository,
  FoodItemRepository,
  FoodExperienceRepository
} from '../repositories/food.repository';
import { ICuisine } from '../models/Cuisine';
import { IFoodItem } from '../models/FoodItem';
import { IFoodExperience } from '../models/FoodExperience';
import { ITimelineProvider, ITimelineEvent, TimelineAggregationService } from '../../../shared/services/TimelineAggregationService';
import { FoodStatus } from '../../../shared/constants/FoodEnums';

export class CuisineService extends BaseService<ICuisine> {
  constructor(protected readonly repo: CuisineRepository) {
    super(repo);
  }
}

export class FoodItemService extends BaseService<IFoodItem> {
  constructor(protected readonly repo: FoodItemRepository) {
    super(repo);
  }
}

export class FoodExperienceService extends BaseService<IFoodExperience> {
  constructor(protected readonly repo: FoodExperienceRepository) {
    super(repo);
  }
}

// --- Timeline Provider ---
export class FoodTimelineProvider implements ITimelineProvider {
  constructor(
    private foodRepo: FoodItemRepository,
    private experienceRepo: FoodExperienceRepository
  ) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter = { createdBy: userId, isDeleted: false };
    const foods = await this.foodRepo.findAll(filter);
    const experiences = await this.experienceRepo.findAll(filter);
    const events: ITimelineEvent[] = [];

    foods.forEach(f => {
      // Added
      events.push({
        id: `food_add_${f._id}`,
        type: 'Food',
        title: `Added to Food Library: ${f.name}`,
        date: f.createdAt,
        meta: { action: 'Food Added' }
      });

      // Rated
      if (f.review?.rating) {
        events.push({
          id: `food_rate_${f._id}`,
          type: 'Food',
          title: `Rated Food: ${f.name} (${f.review.rating}/10)`,
          date: f.updatedAt,
          meta: { action: 'Food Rated' }
        });
      }

      // Wishlist Completed
      if (f.status === FoodStatus.Tried || f.status === FoodStatus.Favorite) {
        events.push({
          id: `food_tried_${f._id}`,
          type: 'Food',
          title: `Tried from Wishlist: ${f.name}`,
          date: f.updatedAt,
          meta: { action: 'Wishlist Completed' }
        });
      }
    });

    experiences.forEach(e => {
      events.push({
        id: `exp_${e._id}`,
        type: 'Food',
        title: `Food Experience: Visited Place for Food`,
        date: e.visitDate,
        meta: { action: 'Experience Added' }
      });
      if (e.place) {
        events.push({
          id: `rest_visit_${e._id}`,
          type: 'Food',
          title: `Restaurant Visited`,
          date: e.visitDate,
          meta: { action: 'Restaurant Visited' }
        });
      }
    });

    return events.filter(e => {
      if (startDate && e.date < startDate) return false;
      if (endDate && e.date > endDate) return false;
      return true;
    });
  }
}

// --- Analytics Service ---
export class FoodAnalyticsService {
  constructor(
    private foodRepo: FoodItemRepository,
    private experienceRepo: FoodExperienceRepository
  ) {}

  async getAnalytics(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const foods = await this.foodRepo.findAll(filter);
    const experiences = await this.experienceRepo.findAll(filter);

    let totalRating = 0;
    let ratedCount = 0;
    foods.forEach(f => {
      if (f.review?.rating) {
        totalRating += f.review.rating;
        ratedCount++;
      }
    });

    return {
      favoriteCuisine: 'Unknown', // mock
      favoritePlace: 'Unknown', // mock
      favoriteCategory: 'Unknown', // mock
      averageSpend: 0, // mock
      visits: experiences.length,
      visitsPerMonth: [], // mock
      averageRating: ratedCount > 0 ? (totalRating / ratedCount) : 0,
      favoritePriceRange: 'Unknown', // mock
      topRatedFoods: foods.sort((a, b) => (b.review?.rating || 0) - (a.review?.rating || 0)).slice(0, 5),
      topRatedPlaces: [] // mock
    };
  }
}

// --- Dashboard Service ---
export class FoodDashboardService {
  constructor(
    private foodRepo: FoodItemRepository,
    private experienceRepo: FoodExperienceRepository,
    private timelineService: TimelineAggregationService
  ) {}

  async getDashboardSummary(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const foods = await this.foodRepo.findAll(filter);
    const experiences = await this.experienceRepo.findAll(filter);

    const favorites = foods.filter(f => f.favorite || f.status === FoodStatus.Favorite);
    const wishlist = foods.filter(f => f.status === FoodStatus.Wishlist);
    const topRated = [...foods].sort((a, b) => (b.review?.rating || 0) - (a.review?.rating || 0)).slice(0, 5);
    const recentExperiences = [...experiences].sort((a, b) => b.visitDate.getTime() - a.visitDate.getTime()).slice(0, 5);
    const recentlyVisited = recentExperiences.map(e => e.place).filter(Boolean).slice(0, 5); // simplified mock
    
    const timelinePreview = await this.timelineService.getTimeline(userId).then(t => t.slice(0, 10));

    return {
      favorites,
      recentlyVisited,
      wishlist,
      topRated,
      recentExperiences,
      timelinePreview
    };
  }
}
