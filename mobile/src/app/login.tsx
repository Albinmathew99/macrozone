
import { useAuth } from '@/auth/AuthContext';
import { colors, globalStyles } from '@/styles/global';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const handleLogin = async () => {
  console.log('Button pressed');
  try {
    await login(email.trim(), password);
    console.log('Login finished');
  } catch (error) {
    console.log('Login error:', error);
    Alert.alert('Login failed', (error as Error).message);
  }
};

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Log in</Text>
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor={colors.textSecondary}
        autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" placeholderTextColor={colors.textSecondary}
        secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log in</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: colors.surface, color: colors.text, padding: 16, borderRadius: 10, marginTop: 16 },
  button: { backgroundColor: colors.primary, padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 24 },
  buttonText: { color: colors.background, fontWeight: 'bold' },
});