export interface Review {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
}

export interface GalleryImage {
  thumb: string;
  original: string;
}

export type CamperForm = 'panelTruck' | 'fullyIntegrated' | 'alcove';

export interface Camper {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  // Vehicle details
  form: CamperForm;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  // Equipment / features
  transmission: string;
  engine: string;
  AC: boolean;
  bathroom: boolean;
  kitchen: boolean;
  TV: boolean;
  radio: boolean;
  refrigerator: boolean;
  microwave: boolean;
  gas: boolean;
  water: boolean;
  gallery: GalleryImage[];
  reviews: Review[];
}

/**
 * Catalog filters (single-select per group, matching the design).
 * Empty string means "no filter applied" for that group.
 */
export interface Filters {
  location: string;
  form: string;
  engine: string;
  transmission: string;
}

/** Shape returned by GET /campers (mockapi with pagination metadata). */
export interface CampersResponse {
  total: number;
  items: Camper[];
}
