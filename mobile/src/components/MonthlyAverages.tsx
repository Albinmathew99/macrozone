import { Meal } from '@/api/meals';
import { useAuth } from '@/auth/AuthContext';
import { macros } from '@/constants/macros';
import { colors } from '@/styles/global';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const SIZE = 240;
const CENTER = SIZE / 2;
const STROKE = 16;
const GAP = 4;

export default function MonthlyAverages({ meals }: { meals: Meal[] }) {
  const { user } = useAuth();   // inside the component
  const now = new Date();

  const month = meals.filter((m) => {
    const d = new Date(m.createdAt);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const days = new Set(month.map((m) => new Date(m.createdAt).toDateString())).size;

  const results = macros.map((macro) => {
    const total = month.reduce((sum, m) => sum + m[macro.key], 0);
    return { ...macro, goal: user?.[macro.goalKey] ?? 0, average: days ? Math.round(total / days) : 0 };
  });

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Daily average this month</Text>

      <View style={{ width: SIZE, height: SIZE }}>
        <Svg width={SIZE} height={SIZE}>
          {results.map(({ key, color, average, goal }, index) => {
            const radius = CENTER - STROKE / 2 - index * (STROKE + GAP);
            const length = 2 * Math.PI * radius;
            const filled = goal ? Math.min(average / goal, 1) : 0;

            return [
              <Circle key={`${key}-track`} cx={CENTER} cy={CENTER} r={radius} fill="none"
                stroke={colors.surface} strokeWidth={STROKE} />,
              <Circle key={key} cx={CENTER} cy={CENTER} r={radius} fill="none"
                stroke={color} strokeWidth={STROKE}
                strokeDasharray={length} strokeDashoffset={length * (1 - filled)}
                rotation="-90" origin={`${CENTER}, ${CENTER}`} />,
            ];
          })}
        </Svg>

        <View style={[StyleSheet.absoluteFill, styles.center]}>
          <Text style={styles.days}>{days}</Text>
          <Text style={styles.small}>days logged</Text>
        </View>
      </View>

      {results.map(({ key, label, unit, color, average, goal }) => (
        <Text key={key} style={[styles.legend, { color }]}>
          ● {label}: {average}{unit} {goal ? `of ${goal}${unit}` : '(no target)'}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', marginTop: 28, marginBottom: 40 },
  heading: { color: colors.text, fontSize: 18, marginBottom: 16 },
  center: { alignItems: 'center', justifyContent: 'center' },
  days: { color: colors.text, fontSize: 24, fontWeight: 'bold' },
  small: { color: colors.textSecondary, fontSize: 11 },
  legend: { fontSize: 15, marginTop: 8 },
});