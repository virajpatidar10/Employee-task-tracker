import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTask, updateTask, deleteTask } from '../api/tasks';
import { getEmployees } from '../api/employees';
import './TaskDetail.css';

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    loadTask();
    loadEmployees();
  }, [id]);

  const loadTask = async () => {
    try {
      const response = await getTask(id);
      setTask(response.data);
      setFormData(response.data);
    } catch (err) {
      console.error('Failed to load task:', err);
    }
  };

  const loadEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
    } catch (err) {
      console.error('Failed to load employees:', err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateTask(id, formData);
      setEditing(false);
      loadTask();
    } catch (err) {
      alert('Failed to update task');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      navigate('/tasks');
    } catch (err) {
      alert('Failed to delete task');
    }
  };

  if (!task) return <div className="loading">Loading...</div>;

  return (
    <div className="task-detail">
      <button onClick={() => navigate('/tasks')} className="btn-back">
        ← Back to Tasks
      </button>

      {!editing ? (
        <div className="task-view">
          <div className="task-header">
            <h1>{task.title}</h1>
            <div className="task-actions">
              <button onClick={() => setEditing(true)} className="btn btn-secondary">
                Edit
              </button>
              <button onClick={handleDelete} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>

          <div className="task-info">
            <div className="info-row">
              <span className="label">Status:</span>
              <span className={`badge status-${task.status}`}>{task.status}</span>
            </div>
            <div className="info-row">
              <span className="label">Priority:</span>
              <span className={`badge priority-${task.priority}`}>{task.priority}</span>
            </div>
            <div className="info-row">
              <span className="label">Assignee:</span>
              <span>{task.assignee?.name || 'Unassigned'}</span>
            </div>
            <div className="info-row">
              <span className="label">Due Date:</span>
              <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</span>
            </div>
          </div>

          <div className="task-description">
            <h3>Description</h3>
            <p>{task.description || 'No description provided'}</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleUpdate} className="task-edit-form">
          <h2>Edit Task</h2>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="5"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="todo">To Do</option>
                <option value="inprogress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Assignee</label>
            <select
              value={formData.assigneeId || ''}
              onChange={(e) => setFormData({...formData, assigneeId: e.target.value})}
            >
              <option value="">Unassigned</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              value={formData.dueDate ? formData.dueDate.split('T')[0] : ''}
              onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Save Changes</button>
            <button type="button" onClick={() => setEditing(false)} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default TaskDetail;
