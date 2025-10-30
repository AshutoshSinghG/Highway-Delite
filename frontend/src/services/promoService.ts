import api from '../config/api';
import { PromoResponse } from '../types';

export const validatePromoCode = async (code: string): Promise<PromoResponse> => {
  const response = await api.post('/promo/validate', { code });
  return response;
};

