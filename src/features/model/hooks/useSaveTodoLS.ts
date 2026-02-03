import { useEffect } from 'react';
import { loadTodos } from '../store/todoSlice';
import { useAppDispatch } from 'app/redux/store';

export const useSaveTodoLS = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      dispatch(loadTodos(JSON.parse(savedTodos)));
    }
  }, [dispatch]);
};
