import { useMemo } from 'react';
import { Todo } from '../types/todo';
import { useAppSelector } from 'app/redux/store';

export const useFiltersAndSort = () => {
  const { todos, filter } = useAppSelector((state) => state.todos);

  const sortTodos = (a: Todo, b: Todo) => {
    if (a.order > b.order) return 1;
    if (a.order < b.order) return -1;
    return 0;
  };

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'all':
        return todos;
      case 'done':
        return todos.filter((todo) => todo.completed);
      case 'notDone':
        return todos.filter((todo) => !todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return { sortTodos, filteredTodos };
};
