import { Request, Response } from 'express';
import * as taskController from '../controllers/taskController';
import * as taskService from '../services/taskService';

jest.mock('../services/taskService');

describe('TaskController', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    mockReq = {};
    mockRes = {
      json: jsonMock,
      status: statusMock,
    };
    jest.clearAllMocks();
  });

  describe('createTask', () => {
    it('should create a task', async () => {
      const taskData = { title: 'Test', dueDate: '2024-12-31T23:59:59Z' };
      const createdTask = { id: '1', ...taskData };
      mockReq.body = taskData;

      (taskService.createTask as jest.Mock).mockResolvedValue(createdTask);

      await taskController.createTask(mockReq as Request, mockRes as Response);

      expect(statusMock).toHaveBeenCalledWith(201);
      expect(jsonMock).toHaveBeenCalledWith(createdTask);
    });

    it('should handle errors', async () => {
      mockReq.body = {};
      (taskService.createTask as jest.Mock).mockRejectedValue(new Error('Error'));

      await taskController.createTask(mockReq as Request, mockRes as Response);

      expect(statusMock).toHaveBeenCalledWith(500);
    });
  });

  describe('getAllTasks', () => {
    it('should return all tasks', async () => {
      const tasks = [{ id: '1', title: 'Task 1' }];
      (taskService.getAllTasks as jest.Mock).mockResolvedValue(tasks);

      await taskController.getAllTasks(mockReq as Request, mockRes as Response);

      expect(jsonMock).toHaveBeenCalledWith(tasks);
    });
  });

  describe('getTaskById', () => {
    it('should return a task', async () => {
      const task = { id: '1', title: 'Task 1' };
      mockReq.params = { id: '1' };
      (taskService.getTaskById as jest.Mock).mockResolvedValue(task);

      await taskController.getTaskById(mockReq as Request, mockRes as Response);

      expect(jsonMock).toHaveBeenCalledWith(task);
    });

    it('should return 404 if task not found', async () => {
      mockReq.params = { id: '999' };
      (taskService.getTaskById as jest.Mock).mockResolvedValue(null);

      await taskController.getTaskById(mockReq as Request, mockRes as Response);

      expect(statusMock).toHaveBeenCalledWith(404);
    });
  });

  describe('updateTask', () => {
    it('should update a task', async () => {
      const updatedTask = { id: '1', title: 'Updated' };
      mockReq.params = { id: '1' };
      mockReq.body = { title: 'Updated' };
      (taskService.updateTask as jest.Mock).mockResolvedValue(updatedTask);

      await taskController.updateTask(mockReq as Request, mockRes as Response);

      expect(jsonMock).toHaveBeenCalledWith(updatedTask);
    });
  });

  describe('deleteTask', () => {
    it('should delete a task', async () => {
      const task = { id: '1', title: 'Task 1' };
      mockReq.params = { id: '1' };
      (taskService.deleteTask as jest.Mock).mockResolvedValue(task);

      await taskController.deleteTask(mockReq as Request, mockRes as Response);

      expect(jsonMock).toHaveBeenCalledWith(task);
    });
  });
});
