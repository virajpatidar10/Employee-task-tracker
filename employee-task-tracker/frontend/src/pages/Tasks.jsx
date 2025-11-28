import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask } from '../api/tasks';
import { getEmployees } from '../api/employees';
import TaskCard from '../components/TaskCard';
import Modal from '../components/Modal';
import './Tasks.css';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [filters, setFilters] = useState({ status: '', assigneeId: '', q: '' });
  const [formData, setFormData] = useState({
    title: '', description: '', status: 'todo', 
    priority: 'medium', assigneeId: '', dueDate: ''
  });

  useEffect(() => {
    loadTasks();
    loadEmployees();
  }, [filters]);

  const loadTasks = async () => {
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.assigneeId) params.assigneeId = filters.assigneeId;
      if (filters.q) params.q = filters.q;
      
      const response = await getTasks(params);
      setTasks(response.data.tasks);
    } catch (err) {
      console.error('Failed to load tasks:', err);
    } finally {
      setLoading(false);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTask(formData);
      setModalOpen(false);
      setFormData({ title: '', description: '', status: 'todo', 
        priority: 'medium', assigneeId: '', dueDate: '' });
      loadTasks();
    } catch (err) {
      alert('Failed to create task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
      loadTasks();
    } catch (err) {
      alert('Failed to update task status');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1>Tasks</h1>
        <button onClick={() => setModalOpen(true)} className="btn btn-primary">
          + Add Task
        </button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.q}
          onChange={(e) => setFilters({...filters, q: e.target.value})}
          className="search-input"
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters({...filters, status: e.target.value})}
        >
          <option value="">All Status</option>
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select
          value={filters.assigneeId}
          onChange={(e) => setFilters({...filters, assigneeId: e.target.value})}
        >
          <option value="">All Employees</option>
          {employees.map(emp => (
            <option key={emp.id} value={emp.id}>{emp.name}</option>
          ))}
        </select>
      </div>

      <div className="tasks-grid">
        {tasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>

      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title="Add Task"
      >
        <form onSubmit={handleSubmit} className="task-form">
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
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="3"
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
              value={formData.assigneeId}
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
              value={formData.dueDate}
              onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
            />
          </div>
          <button type="submit" className="btn btn-primary">Create Task</button>
        </form>
      </Modal>
    </div>
  );
}

export default Tasks;
