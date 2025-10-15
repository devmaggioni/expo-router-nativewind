import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Step2() {
  const router = useRouter();
  return (
    <View>
      <Text>Olá mundo! Step 2</Text>
      <Button
        title="Próximo"
        onPress={() => {
          router.push('/(firstTime)/step3');
        }}
      />
    </View>
  );
}
