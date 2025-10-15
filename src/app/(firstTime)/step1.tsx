import { useTutorialContext } from '@/context/tutorial';
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Step1() {
  const { isTutorial } = useTutorialContext();

  const router = useRouter();
  return (
    <View>
      <Text>{isTutorial ? 'Tutorial Ativo' : 'Tutorial Inativo'}</Text>
      <Text>Olá mundo! Step 1</Text>
      <Button
        title="Próximo"
        onPress={() => {
          router.push('/(firstTime)/step2');
        }}
      />
    </View>
  );
}
