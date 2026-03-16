'use client';

import { Task } from '@/types/task';
import TaskCard from './TaskCard';

interface TaskListProps {
  tasks: Task[]; // Array of tasks to display
  onTaskUpdated: () => void; // Callback to refresh tasks after update/delete
}

/**
 * TaskList component - Displays a list of task cards
 * Shows a message if no tasks exist
 * @param tasks - Array of task objects to display
 * @param onTaskUpdated - Callback function to refresh task list after operations
 */
export default function TaskList({ tasks, onTaskUpdated }: TaskListProps) {
  // Show empty state if no tasks
  if (tasks.length === 0) {
    return <div className="loading">No tasks yet. Create one above!</div>;
  }

  // Render task cards in a grid layout
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onTaskUpdated={onTaskUpdated} />
      ))}
    </div>
  );
}
