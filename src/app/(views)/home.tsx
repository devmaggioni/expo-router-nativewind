import { useTutorialContext } from '@/context/tutorial';
import { useTheme } from '@/hooks/useTheme';
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Home() {
  const { isTutorial, turnOnTutorial } = useTutorialContext();
  const { currentTheme, setTheme } = useTheme();
  const router = useRouter();
  return (
    <View className="bg-primary-l dark:bg-primary-d flex-1 items-center justify-center">
      <Text>{isTutorial ? 'Tutorial Ativo' : 'Tutorial Inativo'}</Text>
      <Text className="text-4xl font-bold text-blue-600">
        Olá Tailwind <Text className="text-purple-500">Css</Text>
      </Text>
      <Text>{currentTheme}</Text>
      <Button
        title="Mudar tema"
        onPress={() => {
          setTheme(currentTheme === 'light' ? 'dark' : 'light');
        }}
      />
      <Button
        title="reativar tutorial"
        onPress={() => {
          turnOnTutorial();
          router.replace('/(firstTime)/step1');
        }}
      />
    </View>
  );
}
