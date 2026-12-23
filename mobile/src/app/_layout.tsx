// import { colors } from '@/styles/global';
// import { Stack } from 'expo-router';

// export default function RootLayout() {
//   return (
//     <Stack
//       screenOptions={{
//         headerStyle: { backgroundColor: colors.header },
//         headerTintColor: '#fff',
//       }}
//     >
//       <Stack.Screen name='index' options={{ headerShown: false }} />
//       <Stack.Screen options={{ title: 'Meals' }} name='meals' />
//     </Stack>
//   );
// }

// import { colors } from '@/styles/global';
// import { Stack } from 'expo-router';

// export default function RootLayout() {
//   return (
//     <Stack
//       screenOptions={{
//         headerStyle: { backgroundColor: colors.header },
//         headerTintColor: '#fff',
//       }}
//     >
//       <Stack.Screen name='index' options={{ headerShown: false }} />
//       <Stack.Screen options={{ title: 'Meals' }} name='meals' />
//       <Stack.Screen options={{ title: 'Add Meal' }} name='add-meal' />
//     </Stack>
//   );
// }
// import { Stack } from 'expo-router';

// export default function RootLayout() {
//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Screen name='(tabs)' />
//     </Stack>
//   );
// }

import { AuthProvider, useAuth } from '@/auth/AuthContext';
import { Stack } from 'expo-router';

function Screens() {
  const { user, loading } = useAuth();
  if (loading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <Screens />
    </AuthProvider>
  );
}