import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';
import { goBackToList } from '../src/lib/goBack';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSave = (): void => {
    if (title.trim() === '') {
      setError('Please enter a title. A task without a title cannot be saved.');
      return;
    }
    addTask(title, notes);
    goBackToList();
  };

  const handleTitleChange = (text: string): void => {
    setTitle(text);
    if (error !== '') {
      setError('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Title *</Text>
        <TextInput
          value={title}
          onChangeText={handleTitleChange}
          placeholder="e.g. Prepare for the quiz"
          style={[styles.input, error !== '' && styles.inputError]}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />
        {error !== '' && <Text style={styles.error}>{error}</Text>}

        <Text style={styles.label}>Notes</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Optional details"
          style={[styles.input, styles.notes]}
          multiline
          textAlignVertical="top"
        />

        <Pressable
          onPress={handleSave}
          accessibilityRole="button"
          style={({ pressed }) => [styles.saveButton, pressed && styles.saveButtonPressed]}
        >
          <Text style={styles.saveButtonText}>Save task</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#111827',
  },
  inputError: {
    borderColor: '#DC2626',
  },
  notes: {
    minHeight: 120,
    paddingTop: 12,
  },
  error: {
    color: '#DC2626',
    marginTop: 6,
    fontSize: 14,
  },
  saveButton: {
    minHeight: 52,
    marginTop: 24,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonPressed: {
    backgroundColor: '#3730A3',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
