import React from 'react';
import { Tag, Select } from 'antd';
import { TodoStatus } from '../types/TodoTypes';

interface TodoStatusCellProps {
  status: TodoStatus;
}

export const TodoStatusCell: React.FC<TodoStatusCellProps> = ({ status }) => {
  let color = 'default';

  switch (status) {
    case TodoStatus.NEW:
      color = 'blue';
      break;
    case TodoStatus.IN_PROGRESS:
      color = 'orange';
      break;
    case TodoStatus.COMPLETED:
      color = 'green';
      break;
  }

  return <Tag color={color}>{status}</Tag>;
};

interface TodoStatusEditorProps {
  value: TodoStatus;
  onStatusChange: (status: TodoStatus) => void;
}

export const TodoStatusEditor: React.FC<TodoStatusEditorProps> = ({
  value,
  onStatusChange,
}) => {
  return (
    <Select
      defaultValue={value}
      onChange={(newValue) => onStatusChange(newValue)}
      style={{ width: '100%' }}
      autoFocus
    >
      <Select.Option value={TodoStatus.NEW}>{TodoStatus.NEW}</Select.Option>
      <Select.Option value={TodoStatus.IN_PROGRESS}>
        {TodoStatus.IN_PROGRESS}
      </Select.Option>
      <Select.Option value={TodoStatus.COMPLETED}>
        {TodoStatus.COMPLETED}
      </Select.Option>
    </Select>
  );
};
