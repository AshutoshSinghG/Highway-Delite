export interface Experience {
  _id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  slots?: Slot[];
}

export interface Slot {
  date: string;
  time: string;
  booked: boolean;
  capacity: number;
}

export interface BookingData {
  experienceId: string;
  userName: string;
  email: string;
  slot: string;
  promoCode?: string;
}

export interface Booking {
  _id: string;
  experienceId: string;
  userName: string;
  email: string;
  slot: string;
  promoCode?: string;
  status: 'confirmed' | 'failed';
  bookingReference: string;
  totalAmount: number;
  discount: number;
  createdAt: string;
}

export interface PromoResponse {
  valid: boolean;
  discount: number;
}

