export interface Artisan {
  id: string;
  name: string;
  location: string;
  story: string;
  specialties: string[];
  profileImage: string;
  rating: number;
  yearsOfExperience: number;
  languages: string[];
}

export interface Product {
  id: string;
  artisanId: string;
  artisanName: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  materials: string[];
  craftingTime: string;
  customizable: boolean;
  inStock: boolean;
  rating: number;
  reviews: number;
  features: string[];
  boughtTogether: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}