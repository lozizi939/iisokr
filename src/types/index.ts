export interface Service {
  name: string;
  duration: string;
  price: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Parlor {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  area: string;
  fullAddress: string;
  phone: string;
  whatsapp: string;
  email?: string;
  categories: string[];
  rating: number;
  reviewCount: number;
  priceRange: "₹" | "₹₹" | "₹₹₹";
  services: Service[];
  amenities: string[];
  images: string[];
  openingHours: {
    weekdays: string;
    weekends: string;
    holidays?: string;
  };
  isFeatured: boolean;
  isVerified: boolean;
  reviews: Review[];
  description: string;
}
