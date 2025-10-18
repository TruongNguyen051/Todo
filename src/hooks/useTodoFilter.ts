import { useState, useMemo } from 'react';
import type { Todo, TodoFilterOptions } from '../types/TodoTypes';

export const useTodoFilter = (todos: Todo[]) => {
  const [filterOptions, setFilterOptions] = useState<TodoFilterOptions>({
    status: 'all',
    searchText: '',
  });

  const filteredTodos = useMemo(() => {
    let filtered = [...todos];
    if (filterOptions.status && filterOptions.status !== 'all') {
      filtered = filtered.filter((todo) => todo.status === filterOptions.status);
    }
    if (filterOptions.searchText) {
      const searchLower = filterOptions.searchText.toLowerCase();
      filtered = filtered.filter((todo) =>
        todo.title.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [todos, filterOptions]);

  return {
    filterOptions,
    setFilterOptions,
    filteredTodos,
  };
};
