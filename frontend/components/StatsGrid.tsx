'use client';

import { Task } from '@/types/task';
import { ListTodo, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface StatsGridProps {
  tasks: Task[];
}

/**
 * StatsGrid component - Summary cards with Lucide icons and real percentage changes
 */
export default function StatsGrid({ tasks }: StatsGridProps) {
  // Get current date boundaries
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

  // Filter tasks by month based on creation date
  const currentMonthTasks = tasks.filter(
    (t) => new Date(t.createdAt) >= currentMonthStart
  );
  const lastMonthTasks = tasks.filter(
    (t) => new Date(t.createdAt) >= lastMonthStart && new Date(t.createdAt) <= lastMonthEnd
  );

  // Current month stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress').length;
  const pendingTasks = tasks.filter((t) => t.status === 'pending').length;

  // Last month stats
  const lastMonthTotal = lastMonthTasks.length;
  const lastMonthCompleted = lastMonthTasks.filter((t) => t.status === 'completed').length;
  const lastMonthInProgress = lastMonthTasks.filter((t) => t.status === 'in-progress').length;
  const lastMonthPending = lastMonthTasks.filter((t) => t.status === 'pending').length;

  /**
   * Calculate percentage change between two values
   * @param current - Current period value
   * @param previous - Previous period value
   * @returns Formatted percentage string with sign
   */
  const calculateChange = (current: number, previous: number): string => {
    if (previous === 0) {
      return current > 0 ? '+100%' : '0%';
    }
    const change = ((current - previous) / previous) * 100;
    const sign = change > 0 ? '+' : '';
    return `${sign}${Math.round(change)}%`;
  };

  // Calculate completion rate
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Calculate changes
  const totalChange = calculateChange(currentMonthTasks.length, lastMonthTotal);
  const completedChange = calculateChange(
    currentMonthTasks.filter((t) => t.status === 'completed').length,
    lastMonthCompleted
  );
  const inProgressChange = calculateChange(
    currentMonthTasks.filter((t) => t.status === 'in-progress').length,
    lastMonthInProgress
  );
  const pendingChange = calculateChange(
    currentMonthTasks.filter((t) => t.status === 'pending').length,
    lastMonthPending
  );

  const stats = [
    {
      label: 'Total Tasks',
      value: totalTasks,
      icon: ListTodo,
      change: totalChange,
      trend: 'vs last month',
      positive: !totalChange.startsWith('-'),
      variant: 'primary',
    },
    {
      label: 'Completed',
      value: completedTasks,
      icon: CheckCircle2,
      change: `${completionRate}%`,
      trend: 'completion rate',
      positive: true,
      variant: 'success',
    },
    {
      label: 'In Progress',
      value: inProgressTasks,
      icon: Clock,
      change: inProgressChange,
      trend: 'vs last month',
      positive: !inProgressChange.startsWith('-'),
      variant: 'warning',
    },
    {
      label: 'Pending',
      value: pendingTasks,
      icon: AlertCircle,
      change: pendingChange,
      trend: 'vs last month',
      positive: pendingChange.startsWith('-'), // Fewer pending is positive
      variant: 'danger',
    },
  ];

  return (
    <div className="summary-section">
      <div className="summary-grid">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`summary-card ${stat.variant}`}>
              <div className="summary-header">
                <div>
                  <div className="summary-label">{stat.label}</div>
                  <div className="summary-value">{stat.value}</div>
                </div>
                <div className="summary-icon">
                  <Icon size={24} strokeWidth={2} />
                </div>
              </div>
              <div className="summary-footer">
                <div className={`summary-change ${stat.positive ? 'positive' : 'negative'}`}>
                  <span>{stat.positive ? '↗' : '↘'}</span>
                  <span>{stat.change}</span>
                </div>
                <div className="summary-trend">{stat.trend}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
