import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'nativewind';
import { useCallback, useEffect, useState } from 'react';

const THEME_KEY = '@app_theme';

export function useTheme() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark' | null>(null);

  // Carrega o tema salvo
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);
        const theme = (savedTheme as 'light' | 'dark') || colorScheme;
        setColorScheme(theme);
        setCurrentTheme(theme);
      } catch (e) {
        console.log('Erro ao carregar tema:', e);
        setCurrentTheme(colorScheme!);
      }
    };
    loadTheme();
  }, []);

  // Função para trocar tema e salvar
  const setTheme = useCallback(
    async (theme: 'light' | 'dark') => {
      setColorScheme(theme);
      setCurrentTheme(theme);
      try {
        await AsyncStorage.setItem(THEME_KEY, theme);
      } catch (e) {
        console.log('Erro ao salvar tema:', e);
      }
    },
    [setColorScheme]
  );

  return { currentTheme, setTheme };
}
