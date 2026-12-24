import { addMeal } from '@/api/meals';
import MealForm, { emptyMeal } from '@/components/MealForm';
import { globalStyles } from '@/styles/global';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text } from 'react-native';

export default function AddMealScreen() {
  const [version, setVersion] = useState(0);   // changing it clears the form

  return (
    <ScrollView style={globalStyles.container} keyboardShouldPersistTaps="handled">
      <Text style={globalStyles.title}>Add Meal</Text>
      <MealForm key={version} initial={emptyMeal} buttonText="Add Meal"
        onSave={async (meal) => {
          await addMeal(meal);
          setVersion(version + 1);
          router.push('/');
        }} />
    </ScrollView>
  );
}