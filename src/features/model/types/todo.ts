export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  order: number;
}

export interface TodoState {
  todos: Todo[];
  filter: 'all' | 'done' | 'notDone';
}
