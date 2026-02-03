import React, { useState } from 'react';
import { useAppDispatch } from 'app/redux/store';
import { addTodo } from 'features/model/store/todoSlice';
import styles from './TodoForm.module.scss';

export const TodoForm = () => {
  const dispatch = useAppDispatch();
  const [textTodo, setTextTodo] = useState('');
  const createTodo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!textTodo) return;

    dispatch(addTodo(textTodo));
    setTextTodo('');
  };

  return (
    <form className={styles.todoForm} onSubmit={createTodo}>
      <input
        className={styles.todoInput}
        value={textTodo}
        onChange={(e) => setTextTodo(e.target.value.trim())}
        type='text'
        placeholder='Добавить задачу'
      />
      <button className={styles.submitButton} type='submit'>
        Добавить задачу
      </button>
    </form>
  );
};
