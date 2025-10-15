import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEY } from './';

/**
 * Liga o tutorial e salva no AsyncStorage
 */
export const turnOnTutorial = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(true));
    console.log('Tutorial ligado');
  } catch (err) {
    console.error('Erro ao ligar tutorial:', err);
    throw err;
  }
};

/**
 * Desliga o tutorial e salva no AsyncStorage
 */
export const turnOffTutorial = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(false));
    console.log('Tutorial desligado');
  } catch (err) {
    console.error('Erro ao desligar tutorial:', err);
    throw err;
  }
};
