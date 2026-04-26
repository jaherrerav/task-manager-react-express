import { useEffect, useState } from 'react';

const apiBase = '/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetch(apiBase)
      .then((res) => res.json())
      .then(setTasks)
      .catch(() => setError('Unable to fetch tasks.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const reloadTasks = () => {
    setLoading(true);
    fetch(apiBase)
      .then((res) => res.json())
      .then(setTasks)
      .catch(() => setError('Unable to refresh tasks.'))
      .finally(() => setLoading(false));
  };

  const handleAdd = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    const response = await fetch(apiBase, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title.trim() })
    });

    if (!response.ok) {
      setError('Failed to add task.');
      return;
    }

    setTitle('');
    reloadTasks();
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const updateTask = async (id, updates) => {
    const response = await fetch(`${apiBase}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });

    if (!response.ok) {
      setError('Unable to update task.');
      return;
    }

    reloadTasks();
  };

  const removeTask = async (id) => {
    const response = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      setError('Unable to delete task.');
      return;
    }
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app-shell">
      <header>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <h1>Task Manager</h1>
          <button className="dark-mode-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
        <p>Add, delete, and mark tasks as completed.</p>
      </header>

      <section className="task-form">
        <form onSubmit={handleAdd}>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter a new task"
          />
          <button type="submit">Add Task</button>
        </form>
      </section>

      <section className="task-toolbar">
        <div className="filter-buttons">
          {['all', 'completed', 'pending'].map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? 'active' : ''}
              onClick={() => setFilter(item)}
            >
              {item === 'all' ? 'All' : item === 'completed' ? 'Completed' : 'Pending'}
            </button>
          ))}
        </div>
        <p className="filter-info">Showing {filteredTasks.length} of {tasks.length} tasks</p>
      </section>

      {error && <div className="error-banner">{error}</div>}

      <section className="task-list">
        {loading ? (
          <p>Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <p>
            {tasks.length === 0
              ? 'No tasks available. Add one to get started.'
              : 'No tasks match this filter.'}
          </p>
        ) : (
          <ul>
            {filteredTasks.map((task) => (
              <li key={task.id} className={task.completed ? 'completed' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => updateTask(task.id, { completed: !task.completed })}
                  />
                  <span>{task.title}</span>
                </label>
                <button className="delete-button" onClick={() => removeTask(task.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
