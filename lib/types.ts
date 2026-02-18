export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'starters' | 'biryani' | 'sides' | 'desserts';
  type: 'veg' | 'non-veg';
  isBestseller?: boolean;
  isSpicy?: boolean;
  calories?: number;
  prepTime?: string;
  serves?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: {
    monThu?: string;
    friSun?: string;
    daily?: string;
    special?: string;
  };
  image: string;
  mapSrc: string;
  features?: string[];
  isFlagship?: boolean;
  hasOutdoor?: boolean;
  hasSeaView?: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
}