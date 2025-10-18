import React, { useRef, useCallback, useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule, themeQuartz } from 'ag-grid-community';
import type { RowDragEndEvent, ICellRendererParams, ICellEditorParams } from 'ag-grid-community';
import type { Todo, TodoFormValues } from '../types/TodoTypes';
import TodoForm from '../components/TodoForm';
import { TodoActions, TodoToolbar, TodoStatusCell, TodoStatusEditor } from '../components';
import { useTodos, useTodoModal, useTodoFilter, createColumnDefs } from '../hooks';
import './TodoList.css';

ModuleRegistry.registerModules([AllCommunityModule]);

const TodoList: React.FC = () => {
  const gridRef = useRef<AgGridReact>(null);
  const {
    todos,
    selectedRows,
    setSelectedRows,
    loading,
    createTodo,
    updateTodo,
    deleteTodo,
    deleteTodos,
    updateTodoOrder,
  } = useTodos();

  const {
    modalVisible,
    modalMode,
    currentTodo,
    openCreateModal,
    openEditModal,
    openViewModal,
    closeModal,
  } = useTodoModal();

  const { filterOptions, setFilterOptions, filteredTodos } = useTodoFilter(todos);

  const statusRenderer = useCallback((params: ICellRendererParams) => {
    return <TodoStatusCell status={params.value} />;
  }, []);

  const statusCellEditor = useCallback((params: ICellEditorParams) => {
    return (
      <TodoStatusEditor
        value={params.value}
        onStatusChange={(status) => {
          params.stopEditing();
          updateTodo(params.data.id, { status });
        }}
      />
    );
  }, [updateTodo]);

  const actionsRenderer = useCallback(
    (params: ICellRendererParams) => {
      return (
        <TodoActions
          todo={params.data}
          onView={openViewModal}
          onEdit={openEditModal}
          onDelete={deleteTodo}
        />
      );
    },
    [openViewModal, openEditModal, deleteTodo]
  );

  const columnDefs = useMemo(
    () => createColumnDefs(statusRenderer, statusCellEditor, actionsRenderer),
    [statusRenderer, statusCellEditor, actionsRenderer]
  );

  const onRowDragEnd = useCallback(
    (event: RowDragEndEvent) => {
      const movingNode = event.node;
      const overNode = event.overNode;

      if (!movingNode || !overNode) return;

      const allRowData: Todo[] = [];
      gridRef.current?.api.forEachNode((node) => {
        if (node.data) {
          allRowData.push(node.data);
        }
      });

      updateTodoOrder(allRowData);
    },
    [updateTodoOrder]
  );

  const onSelectionChanged = useCallback(() => {
    const selectedNodes = gridRef.current?.api.getSelectedRows() || [];
    setSelectedRows(selectedNodes);
  }, [setSelectedRows]);

  const handleFormSubmit = useCallback(
    (values: TodoFormValues) => {
      let success = false;

      if (modalMode === 'create') {
        success = createTodo(values);
      } else if (modalMode === 'edit' && currentTodo) {
        success = updateTodo(currentTodo.id, values);
      }

      if (success) {
        closeModal();
      }
    },
    [modalMode, currentTodo, createTodo, updateTodo, closeModal]
  );

  const handleDeleteSelected = useCallback(() => {
    const ids = selectedRows.map((row) => row.id);
    deleteTodos(ids);
  }, [selectedRows, deleteTodos]);

  return (
    <div className="todo-list-container">
      <div className="todo-list-header">
        <h1>Task Management</h1>
        <div className="todo-list-toolbar">
          <TodoToolbar
            filterOptions={filterOptions}
            onFilterChange={setFilterOptions}
            onAddClick={openCreateModal}
            onDeleteSelected={handleDeleteSelected}
            selectedCount={selectedRows.length}
          />
        </div>
      </div>

      <div style={{ height: 600, width: '100%' }}>
        <AgGridReact
          ref={gridRef}
          rowData={filteredTodos}
          columnDefs={columnDefs}
          rowSelection={{
            mode: 'multiRow',
            checkboxes: true,
            headerCheckbox: true,
            enableClickSelection: false,
          }}
          onSelectionChanged={onSelectionChanged}
          onRowDragEnd={onRowDragEnd}
          rowDragManaged={false}
          animateRows={true}
          loading={loading}
          defaultColDef={{
            resizable: true,
          }}
          theme={themeQuartz}
        />
      </div>

      <TodoForm
        visible={modalVisible}
        mode={modalMode}
        todo={currentTodo}
        onSubmit={handleFormSubmit}
        onCancel={closeModal}
      />
    </div>
  );
};

export default TodoList;
