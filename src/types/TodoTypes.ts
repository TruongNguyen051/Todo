export enum TodoStatus {
  NEW = 'New',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
}


export interface Todo {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  status: TodoStatus;
  order: number;
}


export interface TodoFormValues {
  title: string;
  description?: string;
  dueDate?: string;
  status: TodoStatus;
  order: number;
}


export interface TodoFilterOptions {
  status?: TodoStatus | 'all';
  searchText?: string;
}
