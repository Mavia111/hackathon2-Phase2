'use client';

import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ErrorMessage } from '../ui/error-message';
import { apiClient } from '@/services/api/client';
import { getCookie, decodeJWT } from '@/utils/auth/jwt';

interface TaskCreateFormProps {
  onTaskCreated: () => void;
}

export const TaskCreateForm: React.FC<TaskCreateFormProps> = ({ onTaskCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      setIsLoading(true);
      setError(null);

      try {
        // Get the current user's ID by calling the API to get user details
        // This ensures the token is valid and user is authenticated
        const token = getCookie('better-auth-session-token');

        if (!token) {
          throw new Error('User not authenticated');
        }

        // Try to get user ID from the token first (decode JWT)
        const decodedToken = decodeJWT(token);

        if (!decodedToken || !decodedToken.user_id) {
          throw new Error('Invalid token');
        }

        const userIdFromToken = decodedToken.user_id;

        // Call the API to create the task using the API client
        await apiClient.post(`/api/${userIdFromToken}/tasks`, {
          title: formData.title,
          description: formData.description,
          completed: false
        });

        // Reset form
        setFormData({ title: '', description: '' });

        // Notify parent component
        onTaskCreated();
      } catch (err) {
        setError('Failed to create task. Please try again.');
        console.error('Error creating task:', err);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <form className="space-y-6 p-6" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Title *
        </label>
        <div className="mt-1">
          <Input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            error={!!errors.title}
            placeholder="Enter task title"
          />
          {errors.title && <ErrorMessage message={errors.title} />}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <div className="mt-1">
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
              errors.description ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''
            }`}
            placeholder="Enter task description (optional)"
          />
          {errors.description && <ErrorMessage message={errors.description} />}
        </div>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      )}

      <div className="flex justify-end space-x-3">
        <Button
          type="button"
          variant="secondary"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading}
          isLoading={isLoading}
        >
          {isLoading ? 'Creating...' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};