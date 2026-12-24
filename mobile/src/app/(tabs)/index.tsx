import { useAuth } from '@/auth/AuthContext';
import HomeHeader from '@/components/HomeHeader';
import MacroGrid from '@/components/MacroGrid';
import MonthlyAverages from '@/components/MonthlyAverages';
import { useMeals } from '@/hooks/useMeals';
import { globalStyles } from '@/styles/global';
import { ScrollView, Text } from 'react-native';

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const { meals, loading } = useMeals();
  const today = new Date().toDateString();

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>{user?.name}</Text>
      <HomeHeader />
      {loading && <Text style={{ color: '#aaaaaa' }}>Loading meals...</Text>}
      <MacroGrid meals={meals.filter((m) => new Date(m.createdAt).toDateString() === today)} />
        <MonthlyAverages meals={meals} />
      <Text style={{ color: '#ff5252', marginTop: 24 }} onPress={logout}>Log out</Text>
    </ScrollView>
  );
}