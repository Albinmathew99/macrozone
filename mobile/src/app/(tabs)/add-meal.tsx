import { addMeal } from '@/api/meals';
import { colors, globalStyles } from '@/styles/global';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const empty = { name: '', calories: '', protein: '', carbs: '', fat: '' };
const labels = { name: 'Meal name', calories: 'Calories', protein: 'Protein (g)', carbs: 'Carbs (g)', fat: 'Fat (g)' };

export default function AddMealScreen() {
  const [form, setForm] = useState(empty);

  const save = async () => {
    if (!form.name || !form.calories) {
      Alert.alert('Error', 'Enter a meal name and calories.');
      return;
    }
    try {
      await addMeal({
        name: form.name,
        calories: Math.round(Number(form.calories)),
        protein: Number(form.protein),
        carbs: Number(form.carbs),
        fat: Number(form.fat),
      });
      setForm(empty);
      router.push('/');
    } catch (error) {
      Alert.alert('Error', (error as Error).message);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Meal</Text>
      {(Object.keys(empty) as (keyof typeof empty)[]).map((key) => (
        <TextInput key={key} style={styles.input} placeholder={labels[key]}
          placeholderTextColor={colors.textSecondary}
          keyboardType={key === 'name' ? 'default' : 'numeric'}
          value={form[key]} onChangeText={(text) => setForm({ ...form, [key]: text })} />
      ))}
      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Add Meal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: colors.surface, color: colors.text, padding: 14, borderRadius: 10, marginTop: 12 },
  button: { backgroundColor: colors.primary, padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  buttonText: { color: colors.background, fontWeight: 'bold' },
});