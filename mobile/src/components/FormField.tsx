import { colors } from '@/styles/global';
import { Rule } from '@/utils/validation';
import { useState } from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & { label: string; value: string; rule: Rule; submitted: boolean };

export default function FormField({ label, value, rule, submitted, ...props }: Props) {
  const [touched, setTouched] = useState(false);
  const error = touched || submitted ? rule(value) : '';

  return (
    <View style={{ marginTop: 12 }}>
      <Text style={{ color: colors.textSecondary }}>{label}</Text>
      <TextInput {...props} value={value}
        onBlur={() => setTouched(true)}   // runs when you leave the field
        style={{
          backgroundColor: colors.surface, color: colors.text, padding: 12, borderRadius: 10,
          marginTop: 4, borderWidth: 1, borderColor: error ? colors.alert : colors.surface,
        }} />
      {!!error && <Text style={{ color: colors.alert, marginTop: 4 }}>{error}</Text>}
    </View>
  );
}