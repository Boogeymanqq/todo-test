import './App.css';
import { TodoForm, TodoList } from './features/todos/ui';
import { FiltersBtnTodo } from './shared/ui';

function App() {
  return (
    <div className='App'>
      <TodoForm />
      <FiltersBtnTodo />
      <TodoList />
    </div>
  );
}

export default App;
