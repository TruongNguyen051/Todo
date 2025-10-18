import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import type { Todo, TodoFormValues } from '../types/TodoTypes';
import { TodoService } from '../services/TodoService';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [selectedRows, setSelectedRows] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  const loadTodos = useCallback(() => {
    setLoading(true);
    try {
      const loadedTodos = TodoService.getAllTodos();
      setTodos(loadedTodos);
    } catch (error) {
      message.error('Failed to load todos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const createTodo = useCallback((values: TodoFormValues) => {
    try {
      TodoService.createTodo(values);
      loadTodos();
      message.success('Todo created successfully');
      return true;
    } catch (error) {
      message.error('Failed to create todo');
      console.error(error);
      return false;
    }
  }, [loadTodos]);

  const updateTodo = useCallback((id: string, values: Partial<TodoFormValues>) => {
    try {
      TodoService.updateTodo(id, values);
      loadTodos();
      message.success('Todo updated successfully');
      return true;
    } catch (error) {
      message.error('Failed to update todo');
      console.error(error);
      return false;
    }
  }, [loadTodos]);

  const deleteTodo = useCallback((id: string) => {
    try {
      TodoService.deleteTodo(id);
      loadTodos();
      message.success('Todo deleted successfully');
      return true;
    } catch (error) {
      message.error('Failed to delete todo');
      console.error(error);
      return false;
    }
  }, [loadTodos]);

  const deleteTodos = useCallback((ids: string[]) => {
    if (ids.length === 0) {
      message.warning('Please select at least one todo to delete');
      return false;
    }

    try {
      const count = TodoService.deleteTodos(ids);
      loadTodos();
      setSelectedRows([]);
      message.success(`${count} todo(s) deleted successfully`);
      return true;
    } catch (error) {
      message.error('Failed to delete todos');
      console.error(error);
      return false;
    }
  }, [loadTodos]);

  const updateTodoOrder = useCallback((allTodos: Todo[]) => {
    try {
      TodoService.updateTodoOrder(allTodos);
      loadTodos();
      message.success('Order updated successfully');
      return true;
    } catch (error) {
      message.error('Failed to update order');
      console.error(error);
      return false;
    }
  }, [loadTodos]);

  return {
    todos,
    selectedRows,
    setSelectedRows,
    loading,
    createTodo,
    updateTodo,
    deleteTodo,
    deleteTodos,
    updateTodoOrder,
    loadTodos,
  };
};
