import { API_URL } from '@/auth/AuthContext';
import * as SecureStore from 'expo-secure-store';

export type Meal = {
  id: number; name: string; calories: number;
  protein: number; carbs: number; fat: number; createdAt: string;
};

async function request(options: RequestInit = {}) {
  const token = await SecureStore.getItemAsync('token');
  const response = await fetch(`${API_URL}/api/meals`, {
    ...options,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  });
  if (response.status === 401) throw new Error('Please log out and log in again.');
  if (!response.ok) throw new Error('Request failed. Check the values.');
  return response.json();
}

export const getMeals = (): Promise<Meal[]> => request();

export const addMeal = (meal: Omit<Meal, 'id' | 'createdAt'>): Promise<Meal> =>
  request({ method: 'POST', body: JSON.stringify(meal) });