import { useState, useCallback } from 'react';
import type { Todo } from '../types/TodoTypes';

type ModalMode = 'create' | 'edit' | 'view';

export const useTodoModal = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [currentTodo, setCurrentTodo] = useState<Todo | null>(null);

  const openCreateModal = useCallback(() => {
    setModalMode('create');
    setCurrentTodo(null);
    setModalVisible(true);
  }, []);

  const openEditModal = useCallback((todo: Todo) => {
    setModalMode('edit');
    setCurrentTodo(todo);
    setModalVisible(true);
  }, []);

  const openViewModal = useCallback((todo: Todo) => {
    setModalMode('view');
    setCurrentTodo(todo);
    setModalVisible(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalVisible(false);
    setCurrentTodo(null);
  }, []);

  return {
    modalVisible,
    modalMode,
    currentTodo,
    openCreateModal,
    openEditModal,
    openViewModal,
    closeModal,
  };
};
