import { Request, Response } from 'express';
import * as taskService from '../services/taskService';

/**
 * Handle POST request to create a new task
 * @param req - Express request object containing task data in body
 * @param res - Express response object
 * @returns 201 status with created task, or 500 on error
 */
export const createTask = async (req: Request, res: Response) => {
  try {
    const task = await taskService.createTask(req.body);
    res.status(201).json(task); // 201 Created
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
};

/**
 * Handle GET request to retrieve all tasks
 * @param req - Express request object
 * @param res - Express response object
 * @returns 200 status with array of tasks, or 500 on error
 */
export const getAllTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.json(tasks); // 200 OK (default)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

/**
 * Handle GET request to retrieve a single task by ID
 * @param req - Express request object with task ID in params
 * @param res - Express response object
 * @returns 200 status with task, 404 if not found, or 500 on error
 */
export const getTaskById = async (req: Request, res: Response) => {
  try {
    const task = await taskService.getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' }); // 404 Not Found
    }
    res.json(task); // 200 OK
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch task' });
  }
};

/**
 * Handle PATCH request to update an existing task
 * @param req - Express request object with task ID in params and update data in body
 * @param res - Express response object
 * @returns 200 status with updated task, 404 if not found, or 500 on error
 */
export const updateTask = async (req: Request, res: Response) => {
  try {
    const task = await taskService.updateTask(req.params.id, req.body);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' }); // 404 Not Found
    }
    res.json(task); // 200 OK
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};

/**
 * Handle DELETE request to remove a task
 * @param req - Express request object with task ID in params
 * @param res - Express response object
 * @returns 200 status with deleted task, 404 if not found, or 500 on error
 */
export const deleteTask = async (req: Request, res: Response) => {
  try {
    const task = await taskService.deleteTask(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' }); // 404 Not Found
    }
    res.json(task); // 200 OK
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};
