import { Stack, Link } from 'expo-router';
import { View } from 'react-native';
import { Button } from '@/components/Button';

export default function Home() {
  return (
    <View className="flex-1 bg-white justify-center items-center">
      <Stack.Screen options={{ title: 'Home' }} />

      <Link href="/register" asChild>
        <Button title="Ir a Registro" />
      </Link>
    </View>
  );
}
