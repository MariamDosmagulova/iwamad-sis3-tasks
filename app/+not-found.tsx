import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, router } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Page not found' }} />
      <Text style={styles.code}>404</Text>
      <Text style={styles.text}>Oops! This page doesn’t exist.</Text>
      <Pressable
        onPress={() => router.replace('/')}
        accessibilityRole="link"
        style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}
      >
        <Text style={styles.linkText}>← Back to my tasks</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  code: {
    fontSize: 64,
    fontWeight: '800',
    color: '#4F46E5',
  },
  text: {
    marginTop: 8,
    fontSize: 18,
    color: '#374151',
  },
  link: {
    minHeight: 44,
    marginTop: 20,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  linkPressed: {
    backgroundColor: '#EEF2FF',
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4F46E5',
  },
});
