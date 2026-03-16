import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskCard from '@/components/TaskCard';
import { api } from '@/lib/api';
import { Task } from '@/types/task';

jest.mock('@/lib/api');

describe('TaskCard', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    status: 'pending',
    dueDate: '2024-12-31T23:59:59Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  };

  const mockOnTaskUpdated = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    global.confirm = jest.fn(() => true);
  });

  it('renders task information', () => {
    render(<TaskCard task={mockTask} onTaskUpdated={mockOnTaskUpdated} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    // Check for the status badge which includes the icon
    expect(screen.getByText(/○ pending/i)).toBeInTheDocument();
  });

  it('updates task status', async () => {
    const user = userEvent.setup();
    (api.updateTask as jest.Mock).mockResolvedValue({ ...mockTask, status: 'completed' });

    render(<TaskCard task={mockTask} onTaskUpdated={mockOnTaskUpdated} />);

    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'completed');

    await waitFor(() => {
      expect(api.updateTask).toHaveBeenCalledWith('1', { status: 'completed' });
      expect(mockOnTaskUpdated).toHaveBeenCalled();
    });
  });

  it('deletes task', async () => {
    const user = userEvent.setup();
    (api.deleteTask as jest.Mock).mockResolvedValue(undefined);

    render(<TaskCard task={mockTask} onTaskUpdated={mockOnTaskUpdated} />);

    await user.click(screen.getByRole('button', { name: /delete/i }));

    await waitFor(() => {
      expect(api.deleteTask).toHaveBeenCalledWith('1');
      expect(mockOnTaskUpdated).toHaveBeenCalled();
    });
  });

  it('does not delete when confirmation is cancelled', async () => {
    const user = userEvent.setup();
    global.confirm = jest.fn(() => false);

    render(<TaskCard task={mockTask} onTaskUpdated={mockOnTaskUpdated} />);

    await user.click(screen.getByRole('button', { name: /delete/i }));

    expect(api.deleteTask).not.toHaveBeenCalled();
  });
});
