export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
}

export interface Barber {
  id: string;
  name: string;
  specialization: string;
  bio: string;
  photo: string;
  galleryImages: string[];
}

export interface Booking {
  id: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  userId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}
