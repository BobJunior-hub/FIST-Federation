export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  content: string;
  imageUrl?: string;
}

export interface OlympiadEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  subject: string;
  description: string;
  status: 'upcoming' | 'completed' | 'ongoing';
  type: 'competition' | 'ceremony' | 'workshop';
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'paper' | 'video' | 'book';
  subject: string;
  description: string;
  link?: string;
}

export interface PupilRegistration {
  id: string;
  name: string;
  surname: string;
  email: string;
  phone: string;
  location: string;
  subject: string;
  school: string;
  paymentStatus: 'pending' | 'paid';
  registrationDate: string;
  isReviewed?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  type: 'image' | 'video' | 'certificate';
  url: string;
  category: 'ceremony' | 'winners';
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  missionTitle: string;
  missionText: string;
  aboutImage: string;
}

export enum Subject {
  MATH = 'Mathematics',
  PHYSICS = 'Physics',
  CHEMISTRY = 'Chemistry',
  BIOLOGY = 'Biology',
  CS = 'Computer Science',
}

export type Language = 'en' | 'uz' | 'ru';