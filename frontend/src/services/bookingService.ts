import api from '../config/api';
import { BookingData, Booking } from '../types';

export const createBooking = async (bookingData: BookingData): Promise<Booking> => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

