import { TutorialProvider } from '@/context/tutorial';
import '@/styles/global.css';
import { Slot } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Layout() {
  const insets = useSafeAreaInsets();
  return (
    <TutorialProvider>
      <View
        className="flex-1"
        style={{
          marginTop: insets.top,
          marginBottom: insets.bottom,
        }}>
        <Slot />
      </View>
    </TutorialProvider>
  );
}
