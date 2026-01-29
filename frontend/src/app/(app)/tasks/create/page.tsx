'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { TaskCreateForm } from '@/components/tasks/task-create-form';

export default function CreateTaskPage() {
  const router = useRouter();

  const handleTaskCreated = () => {
    // Redirect to dashboard after task is created
    router.push('/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h2 className="text-lg leading-6 font-medium text-gray-900">Create New Task</h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Fill in the details for your new task
          </p>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <TaskCreateForm onTaskCreated={handleTaskCreated} />
        </div>
      </div>
    </div>
  );
}