import { Meal } from '@/api/meals';
import { useAuth } from '@/auth/AuthContext';
import { macros } from '@/constants/macros';
import { colors } from '@/styles/global';
import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function MacroGrid({ meals }: { meals: Meal[] }) {
  const { user } = useAuth();

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      {macros.map((m) => {
        const total = Math.round(meals.reduce((sum, meal) => sum + meal[m.key], 0));
        const goal = user?.[m.goalKey];
        return (
          <TouchableOpacity key={m.key}
            onPress={() => router.push({ pathname: '/history', params: { macro: m.key } })}
            style={{ width: '47%', backgroundColor: colors.surface, padding: 16, borderRadius: 12 }}>
            <Text style={{ color: m.color }}>{m.label}</Text>
            <Text style={{ color: colors.text, fontSize: 24, fontWeight: 'bold' }}>{total}{m.unit}</Text>
            <Text style={{ color: colors.textSecondary }}>
              {goal ? `of ${goal}${m.unit}` : 'No target set'}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}