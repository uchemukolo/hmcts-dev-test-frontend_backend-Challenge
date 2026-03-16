'use client';

import { useState } from 'react';
import { Task } from '@/types/task';
import { api } from '@/lib/api';
import { Calendar, FileText, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

interface TaskTableProps {
  tasks: Task[];
  onTaskUpdated: () => void;
}

/**
 * TaskTable - Paginated table view with filters
 */
export default function TaskTable({ tasks, onTaskUpdated }: TaskTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortField, setSortField] = useState<'dueDate' | 'createdAt' | 'title'>('dueDate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Sort tasks
  const sortedTasks = [...tasks].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    if (sortField === 'dueDate' || sortField === 'createdAt') {
      aValue = new Date(aValue).getTime();
      bValue = new Date(bValue).getTime();
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedTasks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTasks = sortedTasks.slice(startIndex, endIndex);

  const handleSort = (field: 'dueDate' | 'createdAt' | 'title') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleStatusChange = async (taskId: string, newStatus: string) => {
    try {
      await api.updateTask(taskId, { status: newStatus });
      onTaskUpdated();
    } catch (err) {
      alert('Failed to update task status');
    }
  };

  const handleDelete = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await api.deleteTask(taskId);
      onTaskUpdated();
      // Adjust page if needed
      if (currentTasks.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      alert('Failed to delete task');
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

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: { bg: 'rgba(107, 114, 128, 0.1)', color: 'var(--gray-600)' },
      'in-progress': { bg: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' },
      completed: { bg: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' },
    };
    const style = colors[status as keyof typeof colors] || colors.pending;
    
    return (
      <span 
        style={{
          background: style.bg,
          color: style.color,
          padding: '0.25rem 0.75rem',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.75rem',
          fontWeight: 600,
          display: 'inline-block'
        }}
      >
        {status}
      </span>
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'var(--success)';
      case 'in-progress':
        return 'var(--warning)';
      default:
        return 'var(--gray-400)';
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="loading" style={{ padding: '4rem', fontSize: '1rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
        No tasks yet. Create one to get started!
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-200)', overflow: 'hidden' }}>
      {/* Mobile Card View */}
      <div className="mobile-task-list">
        {currentTasks.map((task) => (
          <div 
            key={task.id}
            style={{
              padding: '1rem',
              borderBottom: '1px solid var(--gray-200)',
              borderLeft: `4px solid ${getStatusColor(task.status)}`,
              background: 'var(--white)'
            }}
          >
            <div style={{ marginBottom: '0.75rem' }}>
              <div style={{ fontWeight: 600, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                {task.title}
              </div>
              {task.description && (
                <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginBottom: '0.5rem' }}>
                  {task.description}
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--gray-600)', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <Calendar size={14} />
                Due: {formatDate(task.dueDate)}
              </div>
              <div>Created: {formatDate(task.createdAt)}</div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <div className="custom-select" style={{ flex: 1 }}>
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                  className="form-select"
                  style={{ fontSize: '0.8125rem', padding: '0.5rem 0.625rem', width: '100%' }}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <button
                onClick={() => handleDelete(task.id)}
                className="btn btn-danger"
                style={{ 
                  fontSize: '0.75rem', 
                  padding: '0.5rem 0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="desktop-task-table" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead>
            <tr style={{ background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-200)' }}>
              <th 
                onClick={() => handleSort('title')}
                style={{ 
                  padding: '1rem', 
                  textAlign: 'left', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  color: 'var(--gray-600)', 
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
              >
                Task {sortField === 'title' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase' }}>
                Description
              </th>
              <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase' }}>
                Status
              </th>
              <th 
                onClick={() => handleSort('dueDate')}
                style={{ 
                  padding: '1rem', 
                  textAlign: 'left', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  color: 'var(--gray-600)', 
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
              >
                Due Date {sortField === 'dueDate' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('createdAt')}
                style={{ 
                  padding: '1rem', 
                  textAlign: 'left', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  color: 'var(--gray-600)', 
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
              >
                Created {sortField === 'createdAt' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th style={{ padding: '1rem', textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase' }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {currentTasks.map((task) => (
              <tr 
                key={task.id} 
                style={{ 
                  borderBottom: '1px solid var(--gray-200)',
                  borderLeft: `4px solid ${getStatusColor(task.status)}`,
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--gray-50)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: 600, color: 'var(--gray-900)', marginBottom: '0.25rem' }}>
                    {task.title}
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {task.description || '—'}
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div className="custom-select" style={{ minWidth: '140px' }}>
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      className="form-select"
                      style={{ fontSize: '0.8125rem', padding: '0.375rem 0.625rem' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.875rem', color: 'var(--gray-700)', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Calendar size={14} />
                    {formatDate(task.dueDate)}
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                    {formatDate(task.createdAt)}
                  </div>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="btn btn-danger"
                    style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.375rem 0.625rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ 
        padding: '1rem', 
        borderTop: '1px solid var(--gray-200)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
          Showing {startIndex + 1} to {Math.min(endIndex, tasks.length)} of {tasks.length} tasks
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn btn-secondary"
            style={{ 
              padding: '0.5rem 0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.875rem'
            }}
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          <div style={{ fontSize: '0.875rem', color: 'var(--gray-700)', padding: '0 0.5rem' }}>
            Page {currentPage} of {totalPages}
          </div>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="btn btn-secondary"
            style={{ 
              padding: '0.5rem 0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.875rem'
            }}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
