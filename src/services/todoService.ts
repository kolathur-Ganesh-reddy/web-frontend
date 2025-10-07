import { apiClient } from '@/lib/api';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export const todoService = {
  async getTodos(): Promise<Todo[]> {
    return await apiClient.get('/api/todos');
  },

  async createTodo(todo: Omit<Todo, 'id'>): Promise<Todo> {
    return await apiClient.post('/api/todos', todo);
  },

  async updateTodo(id: string, todo: Partial<Todo>): Promise<Todo> {
    return await apiClient.put(`/api/todos/${id}`, todo);
  },

  async deleteTodo(id: string): Promise<void> {
    return await apiClient.delete(`/api/todos/${id}`);
  }
};