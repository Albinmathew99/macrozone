import { Meal } from '@/api/meals';
import { macros } from '@/constants/macros';
import { useMeals } from '@/hooks/useMeals';
import { colors, globalStyles } from '@/styles/global';
import { useLocalSearchParams } from 'expo-router';
import { SectionList, Text, View } from 'react-native';

export default function HistoryScreen() {
  const { macro } = useLocalSearchParams<{ macro: string }>();
  const m = macros.find((item) => item.key === macro) ?? macros[0];
  const { meals, loading } = useMeals();

  const days: Record<string, Meal[]> = {};
  meals.forEach((meal) => (days[new Date(meal.createdAt).toDateString()] ??= []).push(meal));
  const sections = Object.entries(days).map(([title, data]) => ({ title, data }));

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>{m.label} history</Text>
      <SectionList
        sections={sections}
        keyExtractor={(meal) => `${meal.id}`}
        ListEmptyComponent={<Text style={{ color: colors.textSecondary }}>{loading ? 'Loading...' : 'No meals yet.'}</Text>}
        renderSectionHeader={({ section }) => (
          <Text style={{ color: m.color, fontSize: 16, marginTop: 20 }}>
            {section.title} · {Math.round(section.data.reduce((sum, meal) => sum + meal[m.key], 0))}{m.unit}
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
            <Text style={{ color: colors.text }}>{item.name}</Text>
            <Text style={{ color: colors.text }}>{item[m.key]}{m.unit}</Text>
          </View>
        )}
      />
    </View>
  );
}