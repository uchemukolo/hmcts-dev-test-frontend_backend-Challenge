'use client';

import { useState, FormEvent } from 'react';
import { api } from '@/lib/api';

interface TaskFormProps {
  onTaskCreated: () => void;
}

/**
 * TaskForm - Clean form for creating tasks
 */
export default function TaskForm({ onTaskCreated }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [dueDate, setDueDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!title || !dueDate) {
      setError('Title and due date are required');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await api.createTask({
        title,
        description: description || undefined,
        status,
        dueDate: new Date(dueDate).toISOString(),
      });
      
      setTitle('');
      setDescription('');
      setStatus('pending');
      setDueDate('');
      onTaskCreated();
    } catch (err) {
      setError('Failed to create task');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-task-panel">
      <h3 className="panel-title">Create New Task</h3>
      
      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div className="form-group">
          <label htmlFor="task-title" className="form-label">Title</label>
          <input
            id="task-title"
            type="text"
            className="form-input"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="task-description" className="form-label">Description</label>
          <textarea
            id="task-description"
            className="form-textarea"
            placeholder="Add task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Due Date */}
        <div className="form-group">
          <label htmlFor="task-due-date" className="form-label">Due Date & Time</label>
          <input
            id="task-due-date"
            type="datetime-local"
            className="form-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </div>

        {/* Status */}
        <div className="form-group">
          <label htmlFor="task-status" className="form-label">Status</label>
          <div className="custom-select">
            <select
              id="task-status"
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="btn btn-primary" 
          disabled={submitting} 
          style={{ width: '100%' }}
        >
          {submitting ? 'Creating...' : 'Create Task'}
        </button>
      </form>
    </div>
  );
}
