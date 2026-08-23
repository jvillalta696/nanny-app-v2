export type UserRole = 'parent' | 'nanny';

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Nanny {
  id: string;
  name: string;
  age: number;
  avatar: string;
  neighborhood: string;
  city: string;
  hourlyRate: number;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  bio: string;
  skills: string[];
  languages: string[];
  verified: boolean;
  backgroundCheck: boolean;
  distanceKm: number;
  availability: string[];
  reviews: Review[];
}

export interface Booking {
  id: string;
  nannyId: string;
  date: string;
  startTime: string;
  endTime: string;
  hours: number;
  address: string;
  kidsCount: number;
  notes: string;
  status: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
  totalCost: number;
  serviceFee: number;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

export interface Chat {
  id: string;
  nannyId: string;
  nannyName: string;
  nannyAvatar: string;
  messages: ChatMessage[];
}

export interface ParentProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  kidsCount: number;
}

export interface NannyRegistration {
  name: string;
  email: string;
  phone: string;
  neighborhood: string;
  experienceYears: number;
  hourlyRate: number;
}
