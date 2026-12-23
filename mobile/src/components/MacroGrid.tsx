import { Meal } from '@/api/meals';
import { StyleSheet, View } from 'react-native';
import MacroCard from './MacroCard';

export default function MacroGrid({ meals }: { meals: Meal[] }) {
  const sum = (key: 'calories' | 'protein' | 'carbs' | 'fat') =>
    Math.round(meals.reduce((total, meal) => total + meal[key], 0));

  return (
    <View style={styles.grid}>
      <MacroCard label="Calories" value={`${sum('calories')}`} goal="2,000" color="#ff6b6b" />
      <MacroCard label="Protein" value={`${sum('protein')}g`} goal="150g" color="#4ecdc4" />
      <MacroCard label="Carbs" value={`${sum('carbs')}g`} goal="250g" color="#ffd93d" />
      <MacroCard label="Fat" value={`${sum('fat')}g`} goal="65g" color="#6bcb77" />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});