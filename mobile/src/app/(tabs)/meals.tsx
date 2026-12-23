import { globalStyles } from '@/styles/global';
import { router } from 'expo-router';
import { Button, ScrollView, Text } from 'react-native';

export default function MealsScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>All Meals</Text>
        <Button
       title="Add a New Meal"
       onPress={() => router.push('/orders')}
     />
  
    </ScrollView>
  );
}