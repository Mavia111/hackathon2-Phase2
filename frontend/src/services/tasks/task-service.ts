import { apiClient } from '../api/client';

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

class TaskService {
  /**
   * Fetch all tasks for the authenticated user
   */
  async getAllTasks(): Promise<Task[]> {
    try {
      return await apiClient.get<Task[]>('/tasks');
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  /**
   * Fetch a specific task by ID
   */
  async getTaskById(id: string): Promise<Task> {
    try {
      return await apiClient.get<Task>(`/tasks/${id}`);
    } catch (error) {
      console.error(`Error fetching task with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Create a new task
   */
  async createTask(taskData: Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    try {
      return await apiClient.post<Task>('/tasks', taskData);
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  /**
   * Update an existing task
   */
  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    try {
      return await apiClient.put<Task>(`/tasks/${id}`, taskData);
    } catch (error) {
      console.error(`Error updating task with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Delete a task
   */
  async deleteTask(id: string): Promise<void> {
    try {
      await apiClient.delete(`/tasks/${id}`);
    } catch (error) {
      console.error(`Error deleting task with id ${id}:`, error);
      throw error;
    }
  }
}

export const taskService = new TaskService();