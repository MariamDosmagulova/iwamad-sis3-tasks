import { Pressable, StyleSheet, Text, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeInDown, FadeOutLeft, LinearTransition } from 'react-native-reanimated';
import { router } from 'expo-router';
import type { Task } from '../types/task';

type TaskRowProps = {
  task: Task;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
};

export default function TaskRow({ task, onDelete, onToggle }: TaskRowProps) {
  return (
    <Animated.View entering={FadeInDown} exiting={FadeOutLeft} layout={LinearTransition}>
      <ReanimatedSwipeable
        friction={2}
        rightThreshold={80}
        overshootRight={false}
        renderRightActions={() => (
          <View style={styles.deleteAction}>
            <Text style={styles.deleteActionText}>Delete</Text>
          </View>
        )}
        onSwipeableOpen={() => onDelete(task.id)}
      >
        <Pressable
          onPress={() => router.push(`/tasks/${task.id}`)}
          onLongPress={() => onToggle(task.id)}
          accessibilityRole="button"
          accessibilityHint="Swipe left to delete. Long-press to mark as done."
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        >
          <View style={[styles.dot, task.done && styles.dotDone]} />
          <Text style={[styles.title, task.done && styles.titleDone]} numberOfLines={1}>
            {task.title}
          </Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </ReanimatedSwipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  rowPressed: {
    backgroundColor: '#EEF2FF',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#4F46E5',
    marginRight: 12,
  },
  dotDone: {
    backgroundColor: '#4F46E5',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  titleDone: {
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  chevron: {
    fontSize: 22,
    color: '#9CA3AF',
  },
  deleteAction: {
    flex: 1,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
  },
  deleteActionText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
