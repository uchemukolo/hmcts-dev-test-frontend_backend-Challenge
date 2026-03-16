import { Task, CreateTaskInput, UpdateTaskInput } from '@/types/task';

// Base URL for the backend API, defaults to localhost:3000 if not set in environment
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * API client for task management operations
 * Provides methods to interact with the backend REST API
 */
export const api = {
  /**
   * Fetch all tasks from the API
   * @returns Promise resolving to array of tasks
   * @throws Error if the request fails
   */
  async getTasks(): Promise<Task[]> {
    const res = await fetch(`${API_URL}/tasks`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json();
  },

  /**
   * Fetch a single task by ID
   * @param id - The unique identifier of the task
   * @returns Promise resolving to the task object
   * @throws Error if the request fails
   */
  async getTask(id: string): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks/${id}`);
    if (!res.ok) throw new Error('Failed to fetch task');
    return res.json();
  },

  /**
   * Create a new task
   * @param data - Task data including title, description, status, and due date
   * @returns Promise resolving to the created task
   * @throws Error if the request fails
   */
  async createTask(data: CreateTaskInput): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create task');
    return res.json();
  },

  /**
   * Update an existing task
   * @param id - The unique identifier of the task to update
   * @param data - Partial task data to update
   * @returns Promise resolving to the updated task
   * @throws Error if the request fails
   */
  async updateTask(id: string, data: UpdateTaskInput): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update task');
    return res.json();
  },

  /**
   * Delete a task
   * @param id - The unique identifier of the task to delete
   * @returns Promise resolving when deletion is complete
   * @throws Error if the request fails
   */
  async deleteTask(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete task');
  },
};
