import type { Task } from '../types/task';

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Finish UI/UX assignment',
    notes: 'Complete the wireframes and submit them in Teams.',
    done: false,
  },
  {
    id: 2,
    title: 'Go to the gym',
    notes: 'Leg day, 1 hour after classes.',
    done: false,
  },
  {
    id: 3,
    title: 'Call mom',
    notes: 'Ask about the weekend plans.',
    done: true,
  },
];