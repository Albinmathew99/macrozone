import { globalStyles } from '@/styles/global';
import { ScrollView, Text } from 'react-native';

export default function OrdersScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>All Orders</Text>
    </ScrollView>
  );
}