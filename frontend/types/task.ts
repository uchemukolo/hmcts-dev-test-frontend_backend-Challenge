// Task object returned from the API
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

// Input data required to create a new task
export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: string;
  dueDate: string;
}

// Input data for updating an existing task (all fields optional)
export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: string;
  dueDate?: string;
}
