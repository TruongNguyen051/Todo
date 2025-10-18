import React from 'react';
import { Button, Space, Select, Input, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import type { TodoFilterOptions } from '../types/TodoTypes';
import { TodoStatus } from '../types/TodoTypes';

const { Search } = Input;

interface TodoToolbarProps {
  filterOptions: TodoFilterOptions;
  onFilterChange: (options: TodoFilterOptions) => void;
  onAddClick: () => void;
  onDeleteSelected: () => void;
  selectedCount: number;
}

export const TodoToolbar: React.FC<TodoToolbarProps> = ({
  filterOptions,
  onFilterChange,
  onAddClick,
  onDeleteSelected,
  selectedCount,
}) => {
  return (
    <Space wrap>
      <Search
        placeholder="Search by title..."
        allowClear
        style={{ width: 250 }}
        onChange={(e) =>
          onFilterChange({ ...filterOptions, searchText: e.target.value })
        }
      />
      
      <Select
        placeholder="Filter by status"
        style={{ width: 200 }}
        value={filterOptions.status}
        onChange={(value) =>
          onFilterChange({ ...filterOptions, status: value })
        }
      >
        <Select.Option value="all">All Status</Select.Option>
        <Select.Option value={TodoStatus.NEW}>{TodoStatus.NEW}</Select.Option>
        <Select.Option value={TodoStatus.IN_PROGRESS}>
          {TodoStatus.IN_PROGRESS}
        </Select.Option>
        <Select.Option value={TodoStatus.COMPLETED}>
          {TodoStatus.COMPLETED}
        </Select.Option>
      </Select>

      <Button type="primary" icon={<PlusOutlined />} onClick={onAddClick}>
        Add Todo
      </Button>

      <Popconfirm
        title={`Are you sure you want to delete ${selectedCount} selected todo(s)?`}
        onConfirm={onDeleteSelected}
        disabled={selectedCount === 0}
        okText="Yes"
        cancelText="No"
      >
        <Button
          danger
          icon={<DeleteOutlined />}
          disabled={selectedCount === 0}
        >
          Delete Selected ({selectedCount})
        </Button>
      </Popconfirm>
    </Space>
  );
};
