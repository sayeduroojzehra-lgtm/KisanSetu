export type UserRole = 'farmer' | 'buyer';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  state?: string;
  district?: string;
  createdAt: string;
}

export type CropCategory =
  | 'cereals'
  | 'pulses'
  | 'vegetables'
  | 'fruits'
  | 'oilseeds'
  | 'spices'
  | 'cash-crops';

export interface Crop {
  id: string;
  name: string;
  nameHi: string;
  category: CropCategory;
  unit: string;
  season: string;
  durationDays: number;
  icon: string;
  gradient: string;
}

export type QualityGrade = 'A' | 'B' | 'C';

export interface Listing {
  id: string;
  cropId: string;
  cropName: string;
  variety: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  qualityGrade: QualityGrade;
  district: string;
  state: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  description: string;
  organic: boolean;
  status: 'active' | 'sold';
  listedAt: string;
}

export interface NewListingInput {
  cropId: string;
  variety: string;
  quantity: number;
  pricePerUnit: number;
  qualityGrade: QualityGrade;
  district: string;
  state: string;
  description: string;
  organic: boolean;
}

export interface ListingFilter {
  search?: string;
  category?: CropCategory | 'all';
  state?: string;
  organicOnly?: boolean;
  sellerId?: string;
}

export type PriceTrend = 'up' | 'down' | 'stable';

export interface MandiPrice {
  id: string;
  cropId: string;
  cropName: string;
  mandi: string;
  district: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  unit: string;
  updatedOn: string;
  trend: PriceTrend;
  changePercent: number;
}

export interface PriceFilter {
  search?: string;
  cropName?: string;
  state?: string;
  sort?: 'price-high' | 'price-low' | 'change';
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
}

export interface PriceStats {
  latest: number;
  min: number;
  max: number;
  avg: number;
}

export type WeatherCondition =
  | 'sunny'
  | 'partly-cloudy'
  | 'cloudy'
  | 'rain'
  | 'heavy-rain'
  | 'storm';

export interface DayForecast {
  day: string;
  date: string;
  tempMax: number;
  tempMin: number;
  condition: WeatherCondition;
  rainChance: number;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  rainChance: number;
  condition: WeatherCondition;
  sunrise: string;
  sunset: string;
}

export interface WeatherAdvisory {
  severity: 'info' | 'warning' | 'critical';
  message: string;
}

export interface WeatherReport {
  district: string;
  state: string;
  current: CurrentWeather;
  forecast: DayForecast[];
  advisories: WeatherAdvisory[];
}

export type SchemeCategory =
  | 'subsidy'
  | 'insurance'
  | 'credit'
  | 'equipment'
  | 'training'
  | 'market';

export interface Scheme {
  id: string;
  title: string;
  titleHi: string;
  ministry: string;
  category: SchemeCategory;
  description: string;
  benefits: string[];
  eligibility: string[];
  applyUrl: string;
  note?: string;
}

export interface Expert {
  id: string;
  name: string;
  specialization: string;
  qualification: string;
  experienceYears: number;
  languages: string[];
  rating: number;
  consultations: number;
  initials: string;
  available: boolean;
}

export interface AdvisoryQuestion {
  id: string;
  question: string;
  crop: string;
  askedByName: string;
  askedAt: string;
  answer?: string;
  answeredBy?: string;
  answeredAt?: string;
}

export interface AskQuestionInput {
  question: string;
  crop: string;
  askedByName: string;
}
