import { useAuth } from '@/auth/AuthContext';
import FormField from '@/components/FormField';
import { macros } from '@/constants/macros';
import { colors, globalStyles } from '@/styles/global';
import { nameRule, numberRule } from '@/utils/validation';
import { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity } from 'react-native';

const goalRule = (key: string) => numberRule(key === 'calories' ? 20000 : 2000, false, false);

export default function ProfileScreen() {
  const { user, updateProfile } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [goals, setGoals] = useState({
    calorieGoal: `${user?.calorieGoal || ''}`,
    proteinGoal: `${user?.proteinGoal || ''}`,
    carbsGoal: `${user?.carbsGoal || ''}`,
    fatGoal: `${user?.fatGoal || ''}`,
  });

  const save = async () => {
    setSubmitted(true);
    if (nameRule(30)(name) || macros.some((m) => goalRule(m.key)(goals[m.goalKey]))) return;

    try {
      await updateProfile({
        name: name.trim(),
        calorieGoal: Number(goals.calorieGoal),
        proteinGoal: Number(goals.proteinGoal),
        carbsGoal: Number(goals.carbsGoal),
        fatGoal: Number(goals.fatGoal),
      });
      Alert.alert('Saved', 'Your profile was updated.');
    } catch (error) {
      Alert.alert('Error', (error as Error).message);
    }
  };

  return (
    <ScrollView style={globalStyles.container} keyboardShouldPersistTaps="handled">
      <Text style={globalStyles.title}>Profile</Text>
      <FormField label="Name" value={name} onChangeText={setName} rule={nameRule(30)} submitted={submitted} />
      {macros.map((m) => (
        <FormField key={m.key} label={`Daily ${m.label} target`} keyboardType="numeric"
          value={goals[m.goalKey]} rule={goalRule(m.key)} submitted={submitted}
          onChangeText={(text) => setGoals({ ...goals, [m.goalKey]: text })} />
      ))}
      <TouchableOpacity onPress={save}
        style={{ backgroundColor: colors.primary, padding: 16, borderRadius: 10, marginTop: 24, marginBottom: 40 }}>
        <Text style={{ textAlign: 'center', fontWeight: 'bold', color: colors.background }}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
