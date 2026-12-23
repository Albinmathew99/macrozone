// import { getMeals, Meal } from '@/api/meals';
// import { useAuth } from '@/auth/AuthContext';
// import HomeHeader from '@/components/HomeHeader';
// import MacroGrid from '@/components/MacroGrid';
// import { globalStyles } from '@/styles/global';
// import { useFocusEffect } from 'expo-router';
// import { useCallback, useState } from 'react';
// import { Alert, ScrollView, Text } from 'react-native';

// export default function HomeScreen() {
//   const { user, logout } = useAuth();
//   const [meals, setMeals] = useState<Meal[]>([]);

//   // Reload every time you come back to this tab
//   useFocusEffect(
//     useCallback(() => {
//       getMeals()
//         .then((all) => setMeals(all.filter(
//           (m) => new Date(m.createdAt).toDateString() === new Date().toDateString())))
//         .catch((error) => Alert.alert('Error', error.message));
//     }, []),
//   );

//   return (
//     <ScrollView style={globalStyles.container}>
//       <Text style={globalStyles.title}>{user?.name}</Text>
//       <HomeHeader />
//       <MacroGrid meals={meals} />
//       <Text style={{ color: '#ff5252', marginTop: 24 }} onPress={logout}>Log out</Text>
//     </ScrollView>
//   );
// }


import { getMeals, Meal } from '@/api/meals';
import { useAuth } from '@/auth/AuthContext';
import HomeHeader from '@/components/HomeHeader';
import MacroGrid from '@/components/MacroGrid';
import { globalStyles } from '@/styles/global';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text } from 'react-native';

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const [meals, setMeals] = useState<Meal[]>([]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadMeals = async () => {
        try {
          const all = await getMeals();

          if (isActive) {
            const today = new Date().toDateString();

            setMeals(
              all.filter(
                (m) =>
                  new Date(m.createdAt).toDateString() === today
              )
            );
          }
        } catch (error) {
          if (isActive) {
            Alert.alert(
              'Error',
              error instanceof Error ? error.message : 'Failed to load meals'
            );
          }
        }
      };

      loadMeals();

      return () => {
        isActive = false;
      };
    }, [])
  );

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>{user?.name}</Text>
      <HomeHeader />
      <MacroGrid meals={meals} />

      <Text
        style={{ color: '#ff5252', marginTop: 24 }}
        onPress={logout}
      >
        Log out
      </Text>
    </ScrollView>
  );
}
