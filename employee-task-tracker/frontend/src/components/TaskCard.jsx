import { Link } from 'react-router-dom';
import './TaskCard.css';

function TaskCard({ task, onStatusChange }) {
  const statusColors = {
    todo: '#6c757d',
    inprogress: '#0d6efd',
    done: '#198754'
  };

  const priorityColors = {
    low: '#6c757d',
    medium: '#ffc107',
    high: '#dc3545'
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <Link to={`/tasks/${task.id}`} className="task-title">
          {task.title}
        </Link>
        <span 
          className="priority-badge" 
          style={{ backgroundColor: priorityColors[task.priority] }}
        >
          {task.priority}
        </span>
      </div>
      
      <p className="task-description">{task.description || 'No description'}</p>
      
      <div className="task-meta">
        <span className="assignee">
          👤 {task.assignee?.name || 'Unassigned'}
        </span>
        <span className="due-date">📅 {formatDate(task.dueDate)}</span>
      </div>

      <div className="task-footer">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="status-select"
          style={{ backgroundColor: statusColors[task.status] }}
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
}

export default TaskCard;
