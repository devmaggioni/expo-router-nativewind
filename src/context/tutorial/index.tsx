// TutorialContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { turnOffTutorial, turnOnTutorial } from './tutorialActions';

type TutorialContextType = {
  isTutorial: boolean;
  turnOnTutorial: () => Promise<void>;
  turnOffTutorial: () => Promise<void>;
  isLoading: boolean;
};

const TutorialContext = createContext<TutorialContextType | undefined>(undefined);

export const STORAGE_KEY = '@isTutorial';

export function TutorialProvider({ children }: { children: ReactNode }) {
  const [isTutorial, setIsTutorial] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Carrega o estado salvo no AsyncStorage
  useEffect(() => {
    const loadTutorialState = async () => {
      try {
        const value = await AsyncStorage.getItem(STORAGE_KEY);
        console.log('Valor carregado do AsyncStorage:', value);

        if (value !== null) {
          setIsTutorial(JSON.parse(value));
        }
      } catch (err) {
        console.error('Erro ao carregar estado do tutorial:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadTutorialState();
  }, []);

  // Funções que atualizam o estado local e persistem
  const handleTurnOn = async () => {
    await turnOnTutorial();
    setIsTutorial(true);
  };

  const handleTurnOff = async () => {
    await turnOffTutorial();
    setIsTutorial(false);
  };

  // Opcional: renderiza loading enquanto carrega do storage
  if (isLoading) {
    return null; // ou um componente de loading
  }

  return (
    <TutorialContext.Provider
      value={{
        isTutorial,
        turnOnTutorial: handleTurnOn,
        turnOffTutorial: handleTurnOff,
        isLoading,
      }}>
      {children}
    </TutorialContext.Provider>
  );
}

export function useTutorialContext() {
  const context = useContext(TutorialContext);
  if (!context) {
    throw new Error('useTutorialContext deve ser usado dentro de um GlobalProvider');
  }
  return context;
}
