import { Meal } from '@/api/meals';
import { colors } from '@/styles/global';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const macros = [
  { key: 'calories', label: 'Calories', unit: ' cal', goal: 2000, color: '#ff6b6b' },
  { key: 'protein', label: 'Protein', unit: 'g', goal: 150, color: '#4ecdc4' },
  { key: 'carbs', label: 'Carbs', unit: 'g', goal: 250, color: '#ffd93d' },
  { key: 'fat', label: 'Fat', unit: 'g', goal: 65, color: '#6bcb77' },
] as const;

const SIZE = 240;
const CENTER = SIZE / 2;
const STROKE = 16;   // ring thickness
const GAP = 4;       // space between rings

export default function MonthlyAverages({ meals }: { meals: Meal[] }) {
  const now = new Date();

  // This month's meals
  const month = meals.filter((m) => {
    const d = new Date(m.createdAt);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  // Number of days that have meals
  const days = new Set(month.map((m) => new Date(m.createdAt).toDateString())).size;

  // Daily average for each macro
  const results = macros.map((macro) => {
    const total = month.reduce((sum, m) => sum + m[macro.key], 0);
    return { ...macro, average: days ? Math.round(total / days) : 0 };
  });

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Daily average this month</Text>

      <View style={{ width: SIZE, height: SIZE }}>
        <Svg width={SIZE} height={SIZE}>
          {results.map(({ key, color, average, goal }, index) => {
            const radius = CENTER - STROKE / 2 - index * (STROKE + GAP); // each ring is smaller
            const length = 2 * Math.PI * radius;
            const filled = Math.min(average / goal, 1);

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
          ● {label}: {average}{unit} of {goal}{unit}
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