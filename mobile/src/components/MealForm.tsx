import { MealInput } from '@/api/meals';
import { colors } from '@/styles/global';
import { nameRule, numberRule } from '@/utils/validation';
import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import FormField from './FormField';

const fields = [
  { key: 'name', label: 'Meal name', rule: nameRule(100) },
  { key: 'calories', label: 'Calories', rule: numberRule(99999, true, false) },
  { key: 'protein', label: 'Protein (g)', rule: numberRule(99999) },
  { key: 'carbs', label: 'Carbs (g)', rule: numberRule(99999) },
  { key: 'fat', label: 'Fat (g)', rule: numberRule(99999) },
] as const;

export const emptyMeal = { name: '', calories: '', protein: '', carbs: '', fat: '' };

type Props = {
  initial: typeof emptyMeal;
  buttonText: string;
  onSave: (meal: MealInput) => Promise<void>;
};

export default function MealForm({ initial, buttonText, onSave }: Props) {
  const [form, setForm] = useState(initial);
  const [submitted, setSubmitted] = useState(false);

  const save = async () => {
    setSubmitted(true);
    if (fields.some((f) => f.rule(form[f.key]))) return;   // stop if any field is wrong
    try {
      await onSave({
        name: form.name.trim(), calories: Number(form.calories),
        protein: Number(form.protein), carbs: Number(form.carbs), fat: Number(form.fat),
      });
    } catch (error) {
      Alert.alert('Error', (error as Error).message);
    }
  };

  return (
    <View>
      {fields.map((f) => (
        <FormField key={f.key} label={f.label} rule={f.rule} submitted={submitted}
          keyboardType={f.key === 'name' ? 'default' : 'numeric'}
          value={form[f.key]} onChangeText={(text) => setForm({ ...form, [f.key]: text })} />
      ))}
      <TouchableOpacity onPress={save}
        style={{ backgroundColor: colors.primary, padding: 16, borderRadius: 10, marginTop: 20 }}>
        <Text style={{ textAlign: 'center', fontWeight: 'bold', color: colors.background }}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}