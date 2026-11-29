import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialTasks } from '../data/tasks';
import type { Task } from '../types/task';

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string, notes: string) => void;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

type TasksProviderProps = {
  children: ReactNode;
};

export function TasksProvider({ children }: TasksProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = (title: string, notes: string): void => {
    setTasks((prev) => {
      const nextId = prev.length === 0 ? 1 : Math.max(...prev.map((t) => t.id)) + 1;
      const newTask: Task = { id: nextId, title: title.trim(), notes: notes.trim(), done: false };
      return [newTask, ...prev];
    });
  };

  const deleteTask = (id: number): void => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id: number): void => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask, toggleTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (context === null) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return context;
}
