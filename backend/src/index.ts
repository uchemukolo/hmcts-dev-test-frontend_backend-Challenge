import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './routes/tasks';
import { errorHandler } from './middleware/errorHandler';

// Load environment variables from .env file
dotenv.config();

// Initialize Express application
const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for cross-origin requests from frontend
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Mount task routes at /tasks endpoint
app.use('/tasks', taskRoutes);

// Global error handling middleware (must be last)
app.use(errorHandler);

// Start the server and listen on specified port
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
