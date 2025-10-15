import { useTutorialContext } from '@/context/tutorial';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function Index() {
  const router = useRouter();
  const { isTutorial } = useTutorialContext();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isTutorial) {
        router.replace('/(firstTime)/step1');
      } else {
        router.replace('/(views)/home');
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [isTutorial, router]);

  return null;
}
