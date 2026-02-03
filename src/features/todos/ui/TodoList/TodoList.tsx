import React, { useEffect, useRef } from 'react';
import { useAppDispatch } from 'app/redux/store';
import { useTodoDnd } from 'features/model/hooks/useTodoDnd';
import { editTodo, toggleTodo, deleteTodo } from 'features/model/store/todoSlice';
import { useFiltersAndSort } from 'features/model/hooks/useFiltersAndSort';
import { useSaveTodoLS } from 'features/model/hooks/useSaveTodoLS';
import styles from './TodoList.module.scss';

export const TodoList: React.FC = () => {
  const [editTodoId, setEditTodoId] = React.useState<null | number>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { dragStartHandler, dragOverHandler, dropHandler, dragElement } = useTodoDnd();

  const dispatch = useAppDispatch();

  const editTodoHandler = (id: number, text: string) => {
    dispatch(editTodo({ id, text }));
  };

  const { filteredTodos, sortTodos } = useFiltersAndSort();

  useEffect(() => {
    if (editTodoId && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editTodoId]);

  useSaveTodoLS();

  return (
    <ul className={styles.todoList}>
      {[...filteredTodos].sort(sortTodos).map((todo) => (
        <li
          draggable
          onDragOver={(e) => dragOverHandler(e)}
          onDragStart={(e) => dragStartHandler(e, todo)}
          onDrop={(e) => dropHandler(e, todo)}
          key={todo.id}
          className={`${styles.todoItem} ${dragElement?.id === todo.id ? styles.dragging : ''}`}
        >
          {editTodoId === todo.id ? (
            <input
              className={styles.editInput}
              ref={inputRef}
              value={todo.text}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => editTodoHandler(todo.id, e.target.value)}
            />
          ) : (
            <span className={`${styles.todoText} ${todo.completed ? styles.completed : ''}`}>{todo.text}</span>
          )}
          <div className={styles.buttonsContainer}>
            <button
              className={`${styles.actionButton} ${editTodoId === todo.id ? styles.saveButton : styles.editButton}`}
              onClick={() => setEditTodoId(editTodoId === todo.id ? null : todo.id)}
            >
              {editTodoId === todo.id ? 'Сохранить' : 'Редактировать'}
            </button>
            <button className={`${styles.actionButton} ${styles.toggleButton}`} onClick={() => dispatch(toggleTodo(todo.id))}>
              {todo.completed ? 'Возобновить' : 'Завершить'}
            </button>
            <button className={`${styles.actionButton} ${styles.deleteButton}`} onClick={() => dispatch(deleteTodo(todo.id))}>
              Удалить
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};
