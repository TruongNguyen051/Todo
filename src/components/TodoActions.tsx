import React from 'react';
import { Button, Space, Popconfirm } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { Todo } from '../types/TodoTypes';

interface TodoActionsProps {
  todo: Todo;
  onView: (todo: Todo) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export const TodoActions: React.FC<TodoActionsProps> = ({
  todo,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <Space size="small">
      <Button
        type="link"
        icon={<EyeOutlined />}
        onClick={() => onView(todo)}
        size="small"
      >
        View
      </Button>
      <Button
        type="link"
        icon={<EditOutlined />}
        onClick={() => onEdit(todo)}
        size="small"
      >
        Edit
      </Button>
      <Popconfirm
        title="Are you sure you want to delete this todo?"
        onConfirm={() => onDelete(todo.id)}
        okText="Yes"
        cancelText="No"
      >
        <Button type="link" danger icon={<DeleteOutlined />} size="small">
          Delete
        </Button>
      </Popconfirm>
    </Space>
  );
};
