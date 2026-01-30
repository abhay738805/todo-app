import { useState, useEffect } from 'react';
import { TodoForm } from './components/TodoForm';
import { TodoItem } from './components/TodoItem';
import { FilterTabs } from './components/FilterTabs';
import { ListTodo } from 'lucide-react';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([
      ...todos,
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
        createdAt: Date.now()
      }
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="container">
      <div className="card">
        <div style={{ padding: '2rem' }}>
          <div className="header">
            <h1>
              <ListTodo style={{ verticalAlign: 'middle', marginRight: '0.5rem', marginTop: '-0.2rem' }} size={40} />
              TaskMaster
            </h1>
            <p>Stay organized, stay productive.</p>
          </div>

          <TodoForm addTodo={addTodo} />

          <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
            <FilterTabs currentFilter={filter} setFilter={setFilter} />
          </div>

          <div className="todo-list">
            {filteredTodos.length > 0 ? (
              filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  toggleTodo={toggleTodo}
                  deleteTodo={deleteTodo}
                  editTodo={editTodo}
                />
              ))
            ) : (
              <div className="empty-state">
                <p>
                  {filter === 'all' && "No tasks yet. Add one above!"}
                  {filter === 'active' && "No active tasks. Good job!"}
                  {filter === 'completed' && "No completed tasks yet."}
                </p>
              </div>
            )}
          </div>

          <div className="footer-info">
            <p>{activeCount} item{activeCount !== 1 ? 's' : ''} left</p>
            {todos.some(t => t.completed) && (
              <button
                className="clear-completed"
                onClick={() => setTodos(todos.filter(t => !t.completed))}
              >
                Clear Completed
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
