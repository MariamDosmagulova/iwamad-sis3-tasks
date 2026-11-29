import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import TaskRow from '../src/components/TaskRow';
import { useTasks } from '../src/context/TasksContext';

export default function TaskListScreen() {
  const { tasks, deleteTask, toggleTask } = useTasks();

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        👉 Swipe a task left to delete it · Long-press to mark it done
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TaskRow task={item} onDelete={deleteTask} onToggle={toggleTask} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No tasks yet 🎉{'\n'}Tap “+ New task” to add your first one.
          </Text>
        }
        contentContainerStyle={tasks.length === 0 ? styles.emptyContainer : undefined}
      />

      <Pressable
        onPress={() => router.push('/new')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
      >
        <Text style={styles.addButtonText}>+ New task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  hint: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 13,
    color: '#4B5563',
    backgroundColor: '#EEF2FF',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    padding: 24,
  },
  addButton: {
    minHeight: 52,
    margin: 16,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonPressed: {
    backgroundColor: '#3730A3',
    transform: [{ scale: 0.98 }],
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
