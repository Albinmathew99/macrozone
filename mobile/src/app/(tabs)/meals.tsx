import { deleteMeal, Meal, updateMeal } from '@/api/meals';
import { useMeals } from '@/hooks/useMeals';
import { colors, globalStyles } from '@/styles/global';
import { useState } from 'react';
import { Alert, Modal, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';

const labels = { name: 'Meal name', calories: 'Calories', protein: 'Protein (g)', carbs: 'Carbs (g)', fat: 'Fat (g)' };
const keys = Object.keys(labels) as (keyof typeof labels)[];

export default function MealsScreen() {
  const { meals, loading, reload } = useMeals();
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '' });

  // Group meals by day (the server sends newest first)
  const days: Record<string, Meal[]> = {};
  meals.forEach((meal) => {
    const day = new Date(meal.createdAt).toDateString();
    (days[day] ??= []).push(meal);
  });
  const sections = Object.entries(days).map(([title, data]) => ({ title, data }));

  const startEdit = (m: Meal) => {
    setForm({ name: m.name, calories: `${m.calories}`, protein: `${m.protein}`, carbs: `${m.carbs}`, fat: `${m.fat}` });
    setEditId(m.id);
  };

  const save = async () => {
    try {
      await updateMeal(editId!, {
        name: form.name,
        calories: Math.round(Number(form.calories)),
        protein: Number(form.protein),
        carbs: Number(form.carbs),
        fat: Number(form.fat),
      });
      setEditId(null);
      await reload();
    } catch (error) {
      Alert.alert('Error', (error as Error).message);
    }
  };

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
        ListEmptyComponent={<Text style={styles.sub}>{loading ? 'Loading...' : 'No meals yet.'}</Text>}
        renderSectionHeader={({ section }) => (
          <Text style={styles.day}>
            {section.title} · {section.data.reduce((t, m) => t + m.calories, 0)} cal
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.text}>{item.name}</Text>
            <Text style={styles.sub}>
              {item.calories} cal · P {item.protein}g · C {item.carbs}g · F {item.fat}g
            </Text>
            <View style={styles.row}>
              <Text style={{ color: colors.primary }} onPress={() => startEdit(item)}>Edit</Text>
              <Text style={{ color: colors.alert }} onPress={() => confirmDelete(item)}>Delete</Text>
            </View>
          </View>
        )}
      />

      <Modal visible={editId !== null} animationType="slide" onRequestClose={() => setEditId(null)}>
        <View style={globalStyles.container}>
          <Text style={globalStyles.title}>Edit Meal</Text>
          {keys.map((key) => (
            <View key={key}>
              <Text style={styles.sub}>{labels[key]}</Text>
              <TextInput style={styles.input} value={form[key]}
                keyboardType={key === 'name' ? 'default' : 'numeric'}
                onChangeText={(text) => setForm({ ...form, [key]: text })} />
            </View>
          ))}
          <View style={styles.row}>
            <Text style={{ color: colors.primary, fontSize: 18 }} onPress={save}>Save</Text>
            <Text style={{ color: colors.alert, fontSize: 18 }} onPress={() => setEditId(null)}>Cancel</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  day: { color: colors.primary, fontSize: 16, marginTop: 20 },
  card: { backgroundColor: colors.surface, padding: 14, borderRadius: 10, marginTop: 10 },
  text: { color: colors.text, fontSize: 17 },
  sub: { color: colors.textSecondary, marginTop: 6 },
  row: { flexDirection: 'row', gap: 24, marginTop: 14 },
  input: { backgroundColor: colors.surface, color: colors.text, padding: 12, borderRadius: 10, marginTop: 4 },
});