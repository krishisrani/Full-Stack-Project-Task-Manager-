import { useState, useEffect, useRef } from 'react';
import { Check, Trash2, Plus, Loader2, Pencil, X } from 'lucide-react';
import { getTasks, createTask, updateTaskStatus, updateTaskTitle, deleteTask } from './api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const editRef = useRef(null);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (editId && editRef.current) editRef.current.focus();
  }, [editId]);

  async function loadTasks() {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasks();
      setTasks(data);
    } catch (e) {
      setError('Could not load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const newTask = await createTask(title);
      setTasks(prev => [newTask, ...prev]);
      setTitle('');
    } catch (e) {
      setError('Failed to add task');
    }
  }

  async function handleToggle(id, current) {
    try {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !current } : t));
      await updateTaskStatus(id, !current);
    } catch (e) {
      setError('Failed to update task');
      loadTasks();
    }
  }

  async function handleDelete(id) {
    try {
      setTasks(prev => prev.filter(t => t.id !== id));
      await deleteTask(id);
    } catch (e) {
      setError('Failed to delete task');
      loadTasks();
    }
  }

  function startEdit(task) {
    setEditId(task.id);
    setEditTitle(task.title);
  }

  function cancelEdit() {
    setEditId(null);
    setEditTitle('');
  }

  async function saveEdit(id) {
    if (!editTitle.trim()) return;
    try {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, title: editTitle.trim() } : t));
      setEditId(null);
      await updateTaskTitle(id, editTitle.trim());
    } catch (e) {
      setError('Failed to edit task');
      loadTasks();
    }
  }

  function handleEditKey(e, id) {
    if (e.key === 'Enter') saveEdit(id);
    if (e.key === 'Escape') cancelEdit();
  }

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="container">
      <div className="header">
        <h1>Task Manager</h1>
        <p>Stay organized, focused, and minimal.</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form className="task-form" onSubmit={handleAdd}>
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={e => setTitle(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="btn btn-primary" disabled={!title.trim() || loading}>
          <Plus size={20} />
          Add
        </button>
      </form>

      {!loading && tasks.length > 0 && (
        <div className="filters">
          {['all', 'active', 'completed'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      )}

      <div className="task-list">
        {loading ? (
          <div className="message"><Loader2 className="loading-spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="message">
            {tasks.length === 0 ? 'No tasks yet. Add one above!' : 'No tasks match this filter.'}
          </div>
        ) : (
          filtered.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-content">
                <div
                  className={`checkbox-wrapper ${task.completed ? 'completed' : ''}`}
                  onClick={() => handleToggle(task.id, task.completed)}
                >
                  {task.completed && <Check size={16} />}
                </div>
                {editId === task.id ? (
                  <input
                    ref={editRef}
                    type="text"
                    className="edit-input"
                    value={editTitle}
                    onChange={e => setEditTitle(e.target.value)}
                    onKeyDown={e => handleEditKey(e, task.id)}
                    onBlur={() => saveEdit(task.id)}
                  />
                ) : (
                  <span
                    className={`task-title ${task.completed ? 'completed' : ''}`}
                    onDoubleClick={() => startEdit(task)}
                  >
                    {task.title}
                  </span>
                )}
              </div>
              <div className="task-actions">
                {editId === task.id ? (
                  <button className="icon-btn" onClick={cancelEdit}>
                    <X size={18} />
                  </button>
                ) : (
                  <button className="icon-btn edit" onClick={() => startEdit(task)}>
                    <Pencil size={16} />
                  </button>
                )}
                <button className="icon-btn delete" onClick={() => handleDelete(task.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
