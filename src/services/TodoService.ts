import { v4 as uuidv4 } from 'uuid';
import type { Todo, TodoFormValues } from '../types/TodoTypes';
import { TodoStatus } from '../types/TodoTypes';

class TodoServiceClass {
  private storageKey = 'todos';

  getAllTodos(): Todo[] {
    try {
      const todosJson = localStorage.getItem(this.storageKey);
      if (!todosJson) {
        return this.getInitialTodos();
      }
      return JSON.parse(todosJson);
    } catch (error) {
      console.error('Error loading todos:', error);
      return this.getInitialTodos();
    }
  }

  private getInitialTodos(): Todo[] {
    const initialTodos: Todo[] = [
      {
        id: uuidv4(),
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the Todo application',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        status: TodoStatus.IN_PROGRESS,
        order: 1,
      },
      {
        id: uuidv4(),
        title: 'Review code changes',
        description: 'Review and approve pending pull requests',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: TodoStatus.NEW,
        order: 2,
      },
      {
        id: uuidv4(),
        title: 'Setup CI/CD pipeline',
        description: 'Configure automated testing and deployment',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        status: TodoStatus.NEW,
        order: 3,
      },
      {
        id: uuidv4(),
        title: 'Fix responsive design issues',
        description: 'Ensure the application works well on mobile devices',
        status: TodoStatus.COMPLETED,
        order: 4,
      },
    ];
    this.saveTodos(initialTodos);
    return initialTodos;
  }

  private saveTodos(todos: Todo[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  }

  createTodo(formValues: TodoFormValues): Todo {
    const todos = this.getAllTodos();
    const newTodo: Todo = {
      id: uuidv4(),
      ...formValues,
    };
    todos.push(newTodo);
    this.saveTodos(todos);
    return newTodo;
  }

  updateTodo(id: string, formValues: Partial<TodoFormValues>): Todo | null {
    const todos = this.getAllTodos();
    const index = todos.findIndex((todo) => todo.id === id);
    
    if (index === -1) {
      return null;
    }

    const updatedTodo = {
      ...todos[index],
      ...formValues,
    };
    
    todos[index] = updatedTodo;
    this.saveTodos(todos);
    return updatedTodo;
  }

  deleteTodo(id: string): boolean {
    const todos = this.getAllTodos();
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    
    if (filteredTodos.length === todos.length) {
      return false;
    }
    
    this.saveTodos(filteredTodos);
    return true;
  }

  deleteTodos(ids: string[]): number {
    const todos = this.getAllTodos();
    const filteredTodos = todos.filter((todo) => !ids.includes(todo.id));
    const deletedCount = todos.length - filteredTodos.length;
    
    if (deletedCount > 0) {
      this.saveTodos(filteredTodos);
    }
    
    return deletedCount;
  }

  getTodoById(id: string): Todo | null {
    const todos = this.getAllTodos();
    return todos.find((todo) => todo.id === id) || null;
  }

  updateTodoOrder(todos: Todo[]): void {
    const updatedTodos = todos.map((todo, index) => ({
      ...todo,
      order: index + 1,
    }));
    this.saveTodos(updatedTodos);
  }

  updateTodoStatus(id: string, status: TodoStatus): Todo | null {
    return this.updateTodo(id, { status });
  }
}

export const TodoService = new TodoServiceClass();
