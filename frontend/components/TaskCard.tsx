'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { Task } from '@/types/task';
import { FileText, Calendar, Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onTaskUpdated: () => void;
}

/**
 * TaskCard - Clean card design with Lucide icons
 */
export default function TaskCard({ task, onTaskUpdated }: TaskCardProps) {
  const [status, setStatus] = useState(task.status);
  const [deleting, setDeleting] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    try {
      await api.updateTask(task.id, { status: newStatus });
      setStatus(newStatus);
      onTaskUpdated();
    } catch (err) {
      alert('Failed to update task status');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
      setDeleting(true);
      await api.deleteTask(task.id);
      onTaskUpdated();
    } catch (err) {
      alert('Failed to delete task');
      setDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'var(--success)';
      case 'in-progress':
        return 'var(--warning)';
      default:
        return 'var(--gray-500)';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'in-progress':
        return '⚡';
      default:
        return '○';
    }
  };

  return (
    <div className="task-card" style={{ opacity: deleting ? 0.5 : 1 }}>
      {/* Status Badge */}
      <div 
        className="task-category" 
        style={{ 
          background: `${getStatusColor(status)}15`,
          color: getStatusColor(status)
        }}
      >
        {getStatusIcon(status)} {status}
      </div>

      {/* Task Title */}
      <h3 className="task-title">{task.title}</h3>

      {/* Task Description */}
      {task.description && (
        <p className="task-description" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
          <FileText size={16} style={{ marginTop: '0.125rem', flexShrink: 0 }} />
          <span>{task.description}</span>
        </p>
      )}

      {/* Due Date */}
      <div className="task-progress" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Calendar size={16} />
        <span>Due: {formatDate(task.dueDate)}</span>
      </div>

      {/* Actions */}
      <div className="task-footer">
        <div className="custom-select" style={{ flex: 1, marginRight: '0.5rem' }}>
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="form-select"
            style={{ fontSize: '0.8125rem', padding: '0.5rem 0.75rem' }}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <button 
          onClick={handleDelete} 
          className="btn btn-danger"
          disabled={deleting}
          style={{ fontSize: '0.8125rem', padding: '0.5rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.375rem' }}
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
}
