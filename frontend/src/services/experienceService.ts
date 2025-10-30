import api from '../config/api';
import { Experience } from '../types';

export const getAllExperiences = async (): Promise<Experience[]> => {
  const response = await api.get('/experiences');
  return response.data;
};

export const getExperienceById = async (id: string): Promise<Experience> => {
  const response = await api.get(`/experiences/${id}`);
  return response.data;
};

