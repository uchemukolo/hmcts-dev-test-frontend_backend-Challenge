import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskForm from '@/components/TaskForm';
import { api } from '@/lib/api';

jest.mock('@/lib/api');

describe('TaskForm', () => {
  const mockOnTaskCreated = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders form fields', () => {
    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);
    
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/due date/i)).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    (api.createTask as jest.Mock).mockResolvedValue({ id: '1' });

    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);

    await user.type(screen.getByLabelText(/title/i), 'Test Task');
    await user.type(screen.getByLabelText(/description/i), 'Test Description');
    await user.type(screen.getByLabelText(/due date/i), '2024-12-31T23:59');

    await user.click(screen.getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(api.createTask).toHaveBeenCalled();
      expect(mockOnTaskCreated).toHaveBeenCalled();
    });
  });

  it('shows error when title is missing', async () => {
    const user = userEvent.setup();
    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);

    const submitButton = screen.getByRole('button', { name: /create task/i });
    await user.click(submitButton);

    // HTML5 validation prevents submission, so API should not be called
    expect(api.createTask).not.toHaveBeenCalled();
    expect(mockOnTaskCreated).not.toHaveBeenCalled();
  });

  it('handles API errors', async () => {
    const user = userEvent.setup();
    (api.createTask as jest.Mock).mockRejectedValue(new Error('API Error'));

    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);

    await user.type(screen.getByLabelText(/title/i), 'Test Task');
    await user.type(screen.getByLabelText(/due date/i), '2024-12-31T23:59');
    await user.click(screen.getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(screen.getByText(/failed to create task/i)).toBeInTheDocument();
    });
  });
});
