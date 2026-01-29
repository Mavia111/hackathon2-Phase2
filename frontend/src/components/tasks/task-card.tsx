import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { apiClient } from '@/services/api/client';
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

interface TaskCardProps {
  task: Task;
  onUpdate: (updatedTask: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdate, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const { user } = useAuth();

  const handleToggleComplete = async () => {
    if (!user) return;

    try {
      setIsUpdating(true);

      // Call the API to toggle the task completion status using the API client
      const updatedTask = await apiClient.request(`/api/${user.id}/tasks/${task.id}/complete`, {
        method: 'PATCH',
      });
      onUpdate(updatedTask);
    } catch (error) {
      console.error('Error updating task:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        setIsDeleting(true);

        // Call the API to delete the task using the API client
        await apiClient.delete(`/api/${user?.id}/tasks/${task.id}`);
        onDelete(task.id);
      } catch (error) {
        console.error('Error deleting task:', error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className="px-4 py-5 sm:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleComplete}
            disabled={isUpdating}
            className="h-4 w-4 text-indigo-600 rounded focus:ring-indigo-500"
          />
          <div className="ml-3">
            <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {task.title}
            </p>
            <p className="text-sm text-gray-500 truncate max-w-xs">
              {task.description}
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Link href={`/tasks/edit/${task.id}`}>
            <Button variant="secondary" size="sm">
              Edit
            </Button>
          </Link>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </div>
      <div className="mt-2 flex items-center text-xs text-gray-500">
        <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
        {task.updated_at !== task.created_at && (
          <span className="ml-2">
            Updated: {new Date(task.updated_at).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );
};