import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { TaskList } from '../task-list';

// Mock the API client and other components
jest.mock('../../../services/api/client', () => ({
  apiClient: {
    get: jest.fn(),
  },
}));

jest.mock('../task-card', () => ({
  TaskCard: ({ task, onUpdate, onDelete }: any) => (
    <div data-testid={`task-${task.id}`}>
      <span>{task.title}</span>
      <button onClick={() => onUpdate(task)}>Update</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  ),
}));

jest.mock('../../ui/loading-spinner', () => ({
  LoadingSpinner: ({ size }: any) => <div data-testid="loading-spinner" data-size={size}>Loading...</div>,
}));

jest.mock('../../ui/error-message', () => ({
  ErrorMessage: ({ message }: any) => <div data-testid="error-message">{message}</div>,
}));

jest.mock('../../ui/empty-state', () => ({
  EmptyState: ({ title, description, actionText, onAction }: any) => (
    <div data-testid="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
      {actionText && <button onClick={onAction}>{actionText}</button>}
    </div>
  ),
}));

describe('TaskList Component', () => {
  test('renders loading spinner initially', () => {
    render(<TaskList />);

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });

  test('renders error message when API call fails', async () => {
    const { apiClient } = require('../../../services/api/client');
    (apiClient.get as jest.MockedFunction<any>).mockRejectedValueOnce(new Error('API Error'));

    render(<TaskList />);

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toBeInTheDocument();
    });
  });

  test('renders empty state when no tasks exist', async () => {
    const { apiClient } = require('../../../services/api/client');
    (apiClient.get as jest.MockedFunction<any>).mockResolvedValueOnce([]);

    render(<TaskList />);

    await waitFor(() => {
      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    });
  });

  test('renders task cards when tasks are available', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Task 1',
        description: 'Description 1',
        completed: false,
        userId: 'user1',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      },
      {
        id: '2',
        title: 'Task 2',
        description: 'Description 2',
        completed: true,
        userId: 'user1',
        createdAt: '2023-01-02T00:00:00Z',
        updatedAt: '2023-01-02T00:00:00Z',
      },
    ];

    const { apiClient } = require('../../../services/api/client');
    (apiClient.get as jest.MockedFunction<any>).mockResolvedValueOnce(mockTasks);

    render(<TaskList />);

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument();
      expect(screen.getByText('Task 2')).toBeInTheDocument();
    });

    expect(screen.getByTestId('task-1')).toBeInTheDocument();
    expect(screen.getByTestId('task-2')).toBeInTheDocument();
  });
});