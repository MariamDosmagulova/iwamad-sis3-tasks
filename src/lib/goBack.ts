import { router } from 'expo-router';


export function goBackToList(): void {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}
