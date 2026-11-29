import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';
import { goBackToList } from '../../src/lib/goBack';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskId = Number(id);
  const { tasks, deleteTask, toggleTask } = useTasks();
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const task = tasks.find((t) => t.id === taskId);

  if (task === undefined) {
    // While the screen is closing after "Delete", show nothing instead of a not-found flash.
    if (isDeleting) {
      return <View style={styles.container} />;
    }
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Task not found' }} />
        <Text style={styles.notFoundTitle}>Task not found</Text>
        <Text style={styles.notFoundText}>
          There is no task with id “{id}”. It may have been deleted.
        </Text>
        <Pressable
          onPress={goBackToList}
          accessibilityRole="button"
          style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
        >
          <Text style={styles.primaryButtonText}>Back to my tasks</Text>
        </Pressable>
      </View>
    );
  }

  const handleDelete = (): void => {
    setIsDeleting(true);
    deleteTask(task.id);
    goBackToList();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <Text style={styles.title}>{task.title}</Text>
      <Text style={[styles.status, task.done && styles.statusDone]}>
        {task.done ? '✓ Done' : '○ Open'}
      </Text>
      <Text style={styles.notes}>{task.notes !== '' ? task.notes : 'No notes.'}</Text>

      <Pressable
        onPress={() => toggleTask(task.id)}
        accessibilityRole="button"
        style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
      >
        <Text style={styles.primaryButtonText}>
          {task.done ? 'Mark as open' : 'Mark as done'}
        </Text>
      </Pressable>

      <Pressable
        onPress={handleDelete}
        accessibilityRole="button"
        style={({ pressed }) => [styles.deleteButton, pressed && styles.deleteButtonPressed]}
      >
        <Text style={styles.deleteButtonText}>Delete task</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  center: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  status: {
    marginTop: 8,
    fontSize: 15,
    color: '#4F46E5',
  },
  statusDone: {
    color: '#16A34A',
  },
  notes: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
    color: '#374151',
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  notFoundText: {
    marginTop: 8,
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  primaryButton: {
    minHeight: 48,
    marginTop: 24,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  primaryButtonPressed: {
    backgroundColor: '#3730A3',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  deleteButton: {
    minHeight: 48,
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonPressed: {
    backgroundColor: '#FEE2E2',
  },
  deleteButtonText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: '700',
  },
});
