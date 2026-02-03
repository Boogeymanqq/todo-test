import { useAppSelector, useAppDispatch } from 'app/redux/store';
import { onFilteredTodo } from 'features/model/store/todoSlice';
import { TodoState } from 'features/model/types/todo';
import styles from './FiltersBtnTodo.module.scss';

export const FiltersBtnTodo = () => {
  const { todos, filter: activeFilter } = useAppSelector((state) => state.todos);
  const dispatch = useAppDispatch();

  const onFilteredTodoHandler = (filter: TodoState['filter']) => dispatch(onFilteredTodo(filter));

  return (
    <>
      {todos.length > 0 ? (
        <div className={styles.filterContainer}>
          <button
            className={`${styles.filterButton} ${styles.allButton} ${activeFilter === 'all' ? styles.active : ''}`}
            onClick={() => onFilteredTodoHandler('all')}
          >
            Все
          </button>
          <button
            className={`${styles.filterButton} ${styles.doneButton} ${activeFilter === 'done' ? styles.active : ''}`}
            onClick={() => onFilteredTodoHandler('done')}
          >
            Выполненные
          </button>
          <button
            className={`${styles.filterButton} ${styles.notDoneButton} ${activeFilter === 'notDone' ? styles.active : ''}`}
            onClick={() => onFilteredTodoHandler('notDone')}
          >
            Невыполненные
          </button>
        </div>
      ) : null}
    </>
  );
};
