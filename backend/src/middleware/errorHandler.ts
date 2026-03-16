import { Request, Response, NextFunction } from 'express';

/**
 * Global error handling middleware
 * Catches any unhandled errors from routes and controllers
 * @param err - Error object
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next function (required for error middleware signature)
 * @returns 500 error response with error details
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log error details to console for debugging
  console.error(err);
  
  // Send generic error response to client
  res.status(500).json({ error: 'Internal server error', message: err.message });
};
