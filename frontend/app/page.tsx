'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { Task } from '@/types/task';
import TopBar from '@/components/TopBar';
import StatsGrid from '@/components/StatsGrid';
import TaskModal from '@/components/TaskModal';
import TaskTable from '@/components/TaskTable';
import { Plus } from 'lucide-react';

/**
 * Home page - Clean task management dashboard
 */
export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStatus, setActiveStatus] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Filter tasks by status
  const filteredTasks = activeStatus
    ? tasks.filter((t) => t.status === activeStatus)
    : tasks;

  // Count tasks per status
  const counts = {
    pending: tasks.filter((t) => t.status === 'pending').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  return (
    <div className="app-layout">
      {/* Main Content */}
      <div className="main-content" style={{ width: '100%' }}>
        <div className="content-wrapper">
          {/* Top Bar with Add Button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="page-header">
              <h1 className="page-title">Daily Tasks</h1>
              <p className="page-subtitle">Manage your caseworker tasks</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Plus size={18} />
              Add Task
            </button>
          </div>

          {/* Summary Cards */}
          <StatsGrid tasks={tasks} />

          {/* Status Filter Tabs */}
          <div className="status-tabs">
            <button
              className={`status-tab ${activeStatus === 'pending' ? 'active' : ''}`}
              onClick={() => setActiveStatus(activeStatus === 'pending' ? null : 'pending')}
            >
              Pending
              <span className="status-count">{counts.pending}</span>
            </button>
            <button
              className={`status-tab ${activeStatus === 'in-progress' ? 'active' : ''}`}
              onClick={() => setActiveStatus(activeStatus === 'in-progress' ? null : 'in-progress')}
            >
              In Progress
              <span className="status-count">{counts['in-progress']}</span>
            </button>
            <button
              className={`status-tab ${activeStatus === 'completed' ? 'active' : ''}`}
              onClick={() => setActiveStatus(activeStatus === 'completed' ? null : 'completed')}
            >
              Completed
              <span className="status-count">{counts.completed}</span>
            </button>
          </div>

          {error && <div className="error">{error}</div>}

          {/* Task Table */}
          {loading ? (
            <div className="loading">Loading your tasks...</div>
          ) : (
            <TaskTable tasks={filteredTasks} onTaskUpdated={loadTasks} />
          )}
        </div>
      </div>

      {/* Task Modal */}
      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onTaskCreated={loadTasks} 
      />
    </div>
  );
}
