import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select, InputNumber } from 'antd';
import dayjs from 'dayjs';
import type { Todo, TodoFormValues } from '../types/TodoTypes';
import { TodoStatus } from '../types/TodoTypes';

const { TextArea } = Input;

interface TodoFormProps {
  visible: boolean;
  mode: 'create' | 'edit' | 'view';
  todo?: Todo | null;
  onSubmit: (values: TodoFormValues) => void;
  onCancel: () => void;
}

const TodoForm: React.FC<TodoFormProps> = ({
  visible,
  mode,
  todo,
  onSubmit,
  onCancel,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (!visible) {
      form.resetFields();
      return;
    }

    if (todo && (mode === 'edit' || mode === 'view')) {
      form.setFieldsValue({
        title: todo.title,
        description: todo.description,
        dueDate: todo.dueDate ? dayjs(todo.dueDate) : undefined,
        status: todo.status,
        order: todo.order,
      });
    } else if (mode === 'create') {
      form.setFieldsValue({
        status: TodoStatus.NEW,
        order: 1,
      });
    }
  }, [visible, todo, mode]);

  const handleOk = () => {
    if (mode === 'view') {
      onCancel();
      return;
    }

    form
      .validateFields()
      .then((values) => {
        const formattedValues: TodoFormValues = {
          ...values,
          dueDate: values.dueDate ? values.dueDate.toISOString() : undefined,
        };
        onSubmit(formattedValues);
        form.resetFields();
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  const getTitle = () => {
    switch (mode) {
      case 'create':
        return 'Add New Todo';
      case 'edit':
        return 'Edit Todo';
      case 'view':
        return 'Todo Details';
      default:
        return 'Todo';
    }
  };

  const getOkText = () => {
    if (mode === 'view') return 'Close';
    return mode === 'create' ? 'Create' : 'Save';
  };

  const isReadOnly = mode === 'view';

  return (
    <Modal
      title={getTitle()}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText={getOkText()}
      cancelText={mode === 'view' ? undefined : 'Cancel'}
      cancelButtonProps={{ style: mode === 'view' ? { display: 'none' } : {} }}
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        name="todoForm"
        disabled={isReadOnly}
        preserve={false}
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[
            { required: true, message: 'Please enter the todo title' },
            { max: 100, message: 'Title must be less than 100 characters' },
          ]}
        >
          <Input
            placeholder="Enter todo title"
            showCount
            maxLength={100}
          />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[
            { max: 500, message: 'Description must be less than 500 characters' },
          ]}
        >
          <TextArea
            placeholder="Enter todo description (optional)"
            rows={4}
            showCount
            maxLength={500}
          />
        </Form.Item>

        <Form.Item
          name="dueDate"
          label="Due Date"
        >
          <DatePicker
            showTime
            format="YYYY-MM-DD HH:mm"
            placeholder="Select due date (optional)"
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
          rules={[{ required: true, message: 'Please select a status' }]}
        >
          <Select placeholder="Select status">
            <Select.Option value={TodoStatus.NEW}>
              {TodoStatus.NEW}
            </Select.Option>
            <Select.Option value={TodoStatus.IN_PROGRESS}>
              {TodoStatus.IN_PROGRESS}
            </Select.Option>
            <Select.Option value={TodoStatus.COMPLETED}>
              {TodoStatus.COMPLETED}
            </Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="order"
          label="Order"
          rules={[
            { required: true, message: 'Please enter the order' },
            { type: 'number', min: 1, message: 'Order must be at least 1' },
          ]}
        >
          <InputNumber
            placeholder="Enter order"
            style={{ width: '100%' }}
            min={1}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TodoForm;
