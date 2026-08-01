export enum FoodCategory { Restaurant = 'Restaurant', Cafe = 'Cafe', Bar = 'Bar', StreetFood = 'StreetFood', HomeCooked = 'HomeCooked', Recipe = 'Recipe', Other = 'Other' }
export enum PriceRange { Cheap = 'Cheap', Budget = 'Budget', Moderate = 'Moderate', Premium = 'Premium', Luxury = 'Luxury' }
export enum FoodStatus { Wishlist = 'Wishlist', Planned = 'Planned', Tried = 'Tried', Favorite = 'Favorite', Frequent = 'Frequent', Archived = 'Archived' }

export interface ICuisine { _id: string; name: string; country?: string; color: string; icon?: string; }
export interface IReview { rating: number; review?: string; favoriteDish?: string; wouldRecommend?: boolean; }
export interface IFavoriteDish { name: string; rating?: number; notes?: string; }
export interface IFoodAIMetadata { preferredCuisine?: string; preferredSpiceLevel?: string; favoriteFlavorProfile?: string; recommendations?: string[]; similarFoods?: string[]; summary?: string; keywords?: string[]; }

export interface IVisitHistory {
  visitDate: string;
  people?: string[];
  photos?: string[];
  rating?: number;
  notes?: string;
  expenses?: string[];
  memories?: string[];
}

export interface IFoodItem {
  _id: string;
  name: string;
  category: FoodCategory;
  cuisine?: string;
  status: FoodStatus;
  priceRange?: PriceRange;
  favorite: boolean;
  rating?: number;
  review?: IReview;
  photos?: string[];
  place?: string;
  visitHistory?: IVisitHistory[];
  favoriteDishes?: IFavoriteDish[];
  vegetarian: boolean;
  vegan: boolean;
  containsEgg: boolean;
  spiceLevel?: string;
  averagePrice?: number;
  tags?: string[];
  notes?: string;
  aiMetadata?: IFoodAIMetadata;
}

export interface IFoodExperience {
  _id: string;
  foodItem: string;
  place?: string;
  visitDate: string;
  people?: string[];
  photos?: string[];
  rating?: number;
  review?: IReview;
  expenses?: string[];
  memories?: string[];
  favorite: boolean;
  notes?: string;
}

export interface IFoodDashboard {
  favorites: IFoodItem[];
  recentlyVisited: any[];
  wishlist: IFoodItem[];
  topRated: IFoodItem[];
  recentExperiences: IFoodExperience[];
  timelinePreview: any[];
}

export interface IFoodAnalytics {
  favoriteCuisine: string;
  favoritePlace: string;
  favoriteCategory: string;
  averageSpend: number;
  visits: number;
  visitsPerMonth: any[];
  averageRating: number;
  favoritePriceRange: string;
  topRatedFoods: IFoodItem[];
  topRatedPlaces: any[];
}
