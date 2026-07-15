export interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
}

export interface Artist {
  id: number;
  name: string;
  category: string;
  city: string;
  startingPrice: number;
  rating: number;

  image: string;
  gallery: string[];

  bio: string;

  videos: string[];

  bookedDates: string[];

  reviews: Review[];
}