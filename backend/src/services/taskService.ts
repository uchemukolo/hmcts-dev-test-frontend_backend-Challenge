import prisma from '../prisma/client';

// Interface for creating a new task
interface CreateTaskInput {
  title: string;
  description?: string;
  status?: string;
  dueDate: string;
}

// Interface for updating an existing task
interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: string;
  dueDate?: string;
}

/**
 * Create a new task in the database
 * @param data - Task data including title, description, status, and due date
 * @returns The newly created task object
 */
export const createTask = async (data: CreateTaskInput) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      status: data.status || 'pending', // Default to 'pending' if not provided
      dueDate: new Date(data.dueDate), // Convert string to Date object
    },
  });
};

/**
 * Retrieve all tasks from the database
 * @returns Array of all tasks, ordered by creation date (newest first)
 */
export const getAllTasks = async () => {
  return prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });
};

/**
 * Retrieve a single task by its ID
 * @param id - The unique identifier of the task
 * @returns The task object if found, null otherwise
 */
export const getTaskById = async (id: string) => {
  return prisma.task.findUnique({
    where: { id },
  });
};

/**
 * Update an existing task with new data
 * @param id - The unique identifier of the task to update
 * @param data - Partial task data to update (only provided fields will be updated)
 * @returns The updated task object if found, null if task doesn't exist
 */
export const updateTask = async (id: string, data: UpdateTaskInput) => {
  // Check if task exists before attempting update
  const task = await getTaskById(id);
  if (!task) return null;

  return prisma.task.update({
    where: { id },
    data: {
      // Only include fields that are provided in the update data
      ...(data.title && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.status && { status: data.status }),
      ...(data.dueDate && { dueDate: new Date(data.dueDate) }),
    },
  });
};

/**
 * Delete a task from the database
 * @param id - The unique identifier of the task to delete
 * @returns The deleted task object if found, null if task doesn't exist
 */
export const deleteTask = async (id: string) => {
  // Check if task exists before attempting deletion
  const task = await getTaskById(id);
  if (!task) return null;

  return prisma.task.delete({
    where: { id },
  });
};
