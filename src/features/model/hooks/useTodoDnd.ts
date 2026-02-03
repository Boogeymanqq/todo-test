import { useState } from 'react';
import { dragTodo } from '../store/todoSlice';
import { Todo } from '../types/todo';
import { useAppDispatch } from 'app/redux/store';

export const useTodoDnd = () => {
  const [dragElement, setDragElement] = useState<Todo | null>(null);
  const dispatch = useAppDispatch();

  const dragStartHandler = (e: React.DragEvent<HTMLLIElement>, todo: Todo) => {
    setDragElement(todo);
  };

  const dragOverHandler = (e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
  };

  const dropHandler = (e: React.DragEvent<HTMLLIElement>, todo: Todo) => {
    if (!dragElement) return;

    e.preventDefault();

    dispatch(dragTodo({ dropTodoElem: todo, dragTodoElem: dragElement }));

    setDragElement(null);
  };

  return { dragStartHandler, dragOverHandler, dropHandler, dragElement };
};
