'use client';

import React, { useState, useEffect } from 'react';
import { apiClient } from '@/services/api/client';
import { TaskCard } from './task-card';
import { LoadingSpinner } from '../ui/loading-spinner';
import { ErrorMessage } from '../ui/error-message';
import { EmptyState } from '../ui/empty-state';
import { useAuth } from '@/context/auth';

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { user, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && user) {
      fetchTasks();
    }
  }, [user, authLoading]);

  const fetchTasks = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);

      // Fetch user's tasks from the API using the API client
      const data = await apiClient.get(`/api/${user.id}/tasks`);
      // Extract tasks from the response (assuming response is { tasks: [...] })
      setTasks(Array.isArray(data.tasks) ? data.tasks : []);
    } catch (err) {
      setError('Failed to load tasks. Please try again later.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(tasks.map(task =>
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const deleteTask = async (id: string) => {
    try {
      if (!user) return;

      // Delete the task using the API client
      await apiClient.delete(`/api/${user.id}/tasks/${id}`);

      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <ErrorMessage message={error} />
        <button
          onClick={fetchTasks}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="p-6">
        <EmptyState
          title="No tasks yet"
          description="Get started by creating your first task"
          actionText="Create Task"
          onAction={() => {
            // Navigate to create task page
            window.location.href = '/tasks/create';
          }}
        />
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-200">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskCard
            task={task}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        </li>
      ))}
    </ul>
  );
};