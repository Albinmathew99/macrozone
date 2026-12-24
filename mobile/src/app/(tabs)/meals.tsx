import { deleteMeal, Meal, updateMeal } from '@/api/meals';
import MealForm from '@/components/MealForm';
import { useMeals } from '@/hooks/useMeals';
import { colors, globalStyles } from '@/styles/global';
import { useState } from 'react';
import { Alert, Modal, ScrollView, SectionList, Text, View } from 'react-native';

export default function MealsScreen() {
  const { meals, loading, reload } = useMeals();
  const [editing, setEditing] = useState<Meal | null>(null);

  const days: Record<string, Meal[]> = {};
  meals.forEach((meal) => (days[new Date(meal.createdAt).toDateString()] ??= []).push(meal));
  const sections = Object.entries(days).map(([title, data]) => ({ title, data }));

  const confirmDelete = (m: Meal) =>
    Alert.alert('Delete meal', `Delete ${m.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          try {
            await deleteMeal(m.id);
            await reload();
          } catch (error) {
            Alert.alert('Error', (error as Error).message);
          }
        },
      },
    ]);

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>All Meals</Text>
      <SectionList
        sections={sections}
        keyExtractor={(m) => `${m.id}`}
        ListEmptyComponent={<Text style={{ color: colors.textSecondary }}>{loading ? 'Loading...' : 'No meals yet.'}</Text>}
        renderSectionHeader={({ section }) => (
          <Text style={{ color: colors.primary, fontSize: 16, marginTop: 20 }}>
            {section.title} · {section.data.reduce((t, m) => t + m.calories, 0)} cal
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: colors.surface, padding: 14, borderRadius: 10, marginTop: 10 }}>
            <Text style={{ color: colors.text, fontSize: 17 }}>{item.name}</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 6 }}>
              {item.calories} cal · P {item.protein}g · C {item.carbs}g · F {item.fat}g
            </Text>
            <View style={{ flexDirection: 'row', gap: 24, marginTop: 14 }}>
              <Text style={{ color: colors.primary }} onPress={() => setEditing(item)}>Edit</Text>
              <Text style={{ color: colors.alert }} onPress={() => confirmDelete(item)}>Delete</Text>
            </View>
          </View>
        )}
      />

      <Modal visible={!!editing} onRequestClose={() => setEditing(null)}>
        <ScrollView style={globalStyles.container} keyboardShouldPersistTaps="handled">
          <Text style={globalStyles.title}>Edit Meal</Text>
          {editing && (
            <MealForm buttonText="Save"
              initial={{
                name: editing.name, calories: `${editing.calories}`, protein: `${editing.protein}`,
                carbs: `${editing.carbs}`, fat: `${editing.fat}`,
              }}
              onSave={async (meal) => {
                await updateMeal(editing.id, meal);
                setEditing(null);
                await reload();
              }} />
          )}
          <Text style={{ color: colors.alert, marginTop: 20 }} onPress={() => setEditing(null)}>Cancel</Text>
        </ScrollView>
      </Modal>
    </View>
  );
}