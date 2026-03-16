import { Router } from 'express';
import * as taskController from '../controllers/taskController';
import { validateCreateTask, validateUpdateTask } from '../middleware/validation';

// Create Express router for task-related routes
const router = Router();

// POST /tasks - Create a new task (with validation middleware)
router.post('/', validateCreateTask, taskController.createTask);

// GET /tasks - Retrieve all tasks
router.get('/', taskController.getAllTasks);

// GET /tasks/:id - Retrieve a specific task by ID
router.get('/:id', taskController.getTaskById);

// PATCH /tasks/:id - Update a specific task (with validation middleware)
router.patch('/:id', validateUpdateTask, taskController.updateTask);

// DELETE /tasks/:id - Delete a specific task
router.delete('/:id', taskController.deleteTask);

export default router;
