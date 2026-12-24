import { useAuth } from '@/auth/AuthContext';
import FormField from '@/components/FormField';
import { colors, globalStyles } from '@/styles/global';
import { emailRule, requiredPassword } from '@/utils/validation';
import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleLogin = async () => {
    setSubmitted(true);
    if (emailRule(email) || requiredPassword(password)) return;
    try {
      await login(email.trim(), password);
    } catch (error) {
      Alert.alert('Login failed', (error as Error).message);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Log in</Text>
      <FormField label="Email" value={email} onChangeText={setEmail} rule={emailRule}
        submitted={submitted} autoCapitalize="none" keyboardType="email-address" />
      <FormField label="Password" value={password} onChangeText={setPassword}
        rule={requiredPassword} submitted={submitted} secureTextEntry />
      <TouchableOpacity onPress={handleLogin}
        style={{ backgroundColor: colors.primary, padding: 16, borderRadius: 10, marginTop: 24 }}>
        <Text style={{ textAlign: 'center', fontWeight: 'bold', color: colors.background }}>Log in</Text>
      </TouchableOpacity>
    </View>
  );
}