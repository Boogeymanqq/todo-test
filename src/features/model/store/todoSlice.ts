import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Todo, TodoState } from '../types/todo';

const initialState: TodoState = {
  todos: [],
  filter: 'all',
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload,
        completed: false,
        order: Date.now(),
      };
      state.todos.push(newTodo);
      localStorage.setItem('todos', JSON.stringify(state.todos));
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
      localStorage.setItem('todos', JSON.stringify(state.todos));
    },
    editTodo: (state, action: PayloadAction<{ id: number; text: string }>) => {
      state.todos.map((todo) => {
        if (todo.id === action.payload.id) {
          todo.text = action.payload.text;
        }
        return todo;
      });
      localStorage.setItem('todos', JSON.stringify(state.todos));
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      localStorage.setItem('todos', JSON.stringify(state.todos));
    },
    dragTodo: (state, action: PayloadAction<{ dropTodoElem: Todo; dragTodoElem: Todo }>) => {
      const { dropTodoElem, dragTodoElem } = action.payload;

      state.todos.map((todo) => {
        if (todo.id === dropTodoElem.id) {
          todo.order = dragTodoElem.order;
        }
        if (todo.id === dragTodoElem.id) {
          todo.order = dropTodoElem.order;
        }
        return todo;
      });

      localStorage.setItem('todos', JSON.stringify(state.todos));
    },
    onFilteredTodo: (state, action: PayloadAction<TodoState['filter']>) => {
      state.filter = action.payload;
    },
    loadTodos: (state, action: PayloadAction<Todo[]>) => {
      state.todos = action.payload;
    },
  },
});

export const { addTodo, toggleTodo, editTodo, deleteTodo, dragTodo, onFilteredTodo, loadTodos } = todoSlice.actions;
export default todoSlice.reducer;
