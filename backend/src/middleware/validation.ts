import { Request, Response, NextFunction } from 'express';

/**
 * Middleware to validate task creation request data
 * Ensures title and dueDate are present and valid
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next function to continue to controller
 * @returns 400 error response if validation fails, otherwise calls next()
 */
export const validateCreateTask = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { title, dueDate } = req.body;

  // Validate title is present and non-empty
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }

  // Validate dueDate is present
  if (!dueDate) {
    return res.status(400).json({ error: 'Due date is required' });
  }

  // Validate dueDate is a valid date string
  const date = new Date(dueDate);
  if (isNaN(date.getTime())) {
    return res.status(400).json({ error: 'Due date must be a valid date' });
  }

  // Validation passed, proceed to controller
  next();
};

/**
 * Middleware to validate task update request data
 * Validates only the fields that are provided (partial update)
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next function to continue to controller
 * @returns 400 error response if validation fails, otherwise calls next()
 */
export const validateUpdateTask = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { title, dueDate } = req.body;

  // Validate title only if provided (optional for updates)
  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }

  // Validate dueDate only if provided (optional for updates)
  if (dueDate !== undefined) {
    const date = new Date(dueDate);
    if (isNaN(date.getTime())) {
      return res.status(400).json({ error: 'Due date must be a valid date' });
    }
  }

  // Validation passed, proceed to controller
  next();
};
