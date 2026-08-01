import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Cuisine, ICuisine } from '../models/Cuisine';
import { FoodItem, IFoodItem } from '../models/FoodItem';
import { FoodExperience, IFoodExperience } from '../models/FoodExperience';

export class CuisineRepository extends BaseRepository<ICuisine> {
  constructor() {
    super(Cuisine);
  }
}

export class FoodItemRepository extends BaseRepository<IFoodItem> {
  constructor() {
    super(FoodItem);
  }
}

export class FoodExperienceRepository extends BaseRepository<IFoodExperience> {
  constructor() {
    super(FoodExperience);
  }
}
