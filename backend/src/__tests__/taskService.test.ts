import * as taskService from '../services/taskService';
import prisma from '../prisma/client';

jest.mock('../prisma/client', () => ({
  __esModule: true,
  default: {
    task: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  },
}));

describe('TaskService', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createTask', () => {
    it('should create a task', async () => {
      const input = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        dueDate: '2024-12-31T23:59:59Z',
      };
      const expectedTask = { id: '1', ...input, dueDate: new Date(input.dueDate) };

      (prisma.task.create as jest.Mock).mockResolvedValue(expectedTask);

      const result = await taskService.createTask(input);

      expect(result).toEqual(expectedTask);
      expect(prisma.task.create).toHaveBeenCalled();
    });
  });

  describe('getAllTasks', () => {
    it('should return all tasks', async () => {
      const tasks = [
        { id: '1', title: 'Task 1' },
        { id: '2', title: 'Task 2' },
      ];
      (prisma.task.findMany as jest.Mock).mockResolvedValue(tasks);

      const result = await taskService.getAllTasks();

      expect(result).toEqual(tasks);
      expect(prisma.task.findMany).toHaveBeenCalled();
    });
  });

  describe('getTaskById', () => {
    it('should return a task by id', async () => {
      const task = { id: '1', title: 'Task 1' };
      (prisma.task.findUnique as jest.Mock).mockResolvedValue(task);

      const result = await taskService.getTaskById('1');

      expect(result).toEqual(task);
    });

    it('should return null if task not found', async () => {
      (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await taskService.getTaskById('999');

      expect(result).toBeNull();
    });
  });

  describe('updateTask', () => {
    it('should update a task', async () => {
      const task = { id: '1', title: 'Old Title' };
      const updateData = { title: 'New Title' };
      const updatedTask = { ...task, ...updateData };

      (prisma.task.findUnique as jest.Mock).mockResolvedValue(task);
      (prisma.task.update as jest.Mock).mockResolvedValue(updatedTask);

      const result = await taskService.updateTask('1', updateData);

      expect(result).toEqual(updatedTask);
    });

    it('should return null if task not found', async () => {
      (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await taskService.updateTask('999', { title: 'New' });

      expect(result).toBeNull();
    });
  });

  describe('deleteTask', () => {
    it('should delete a task', async () => {
      const task = { id: '1', title: 'Task 1' };
      (prisma.task.findUnique as jest.Mock).mockResolvedValue(task);
      (prisma.task.delete as jest.Mock).mockResolvedValue(task);

      const result = await taskService.deleteTask('1');

      expect(result).toEqual(task);
      expect(prisma.task.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    });

    it('should return null if task not found', async () => {
      (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await taskService.deleteTask('999');

      expect(result).toBeNull();
    });
  });
});
