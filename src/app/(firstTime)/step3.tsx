import { useTutorialContext } from '@/context/tutorial';
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Step3() {
  const { turnOffTutorial } = useTutorialContext();
  const router = useRouter();
  return (
    <View>
      <Text>Olá mundo! Step 3</Text>
      <Button
        title="Encerrar"
        onPress={() => {
          turnOffTutorial();
          router.push('/(views)/home');
        }}
      />
    </View>
  );
}
