import { getMeals, Meal } from '@/api/meals';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

export function useMeals() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    try {
      const data = await getMeals();
      console.log('Meals loaded:', data.length);
      setMeals(data);
    } catch (error) {
      Alert.alert('Error', (error as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);                       // first open
  useFocusEffect(useCallback(() => { reload(); }, [reload]));     // coming back

  return { meals, loading, reload };
}