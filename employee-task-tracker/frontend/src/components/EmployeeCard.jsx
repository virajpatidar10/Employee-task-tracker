import { useState } from 'react';
import './EmployeeCard.css';

function EmployeeCard({ employee, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleEdit = () => {
    setMenuOpen(false);
    onEdit(employee);
  };

  const handleDelete = () => {
    setMenuOpen(false);
    onDelete(employee._id || employee.id);
  };

  return (
    <div className="employee-card">
      <div className="employee-avatar">
        {employee.name.charAt(0).toUpperCase()}
      </div>
      <div className="employee-info">
        <h3>{employee.name}</h3>
        <p className="employee-email">{employee.email}</p>
        <span className="employee-role">{employee.role}</span>
      </div>
      <div className="employee-actions">
        <button 
          className="menu-button" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="More options"
        >
          ⋮
        </button>
        {menuOpen && (
          <>
            <div className="menu-overlay" onClick={() => setMenuOpen(false)} />
            <div className="dropdown-menu">
              <button onClick={handleEdit} className="menu-item">
                <span className="menu-icon">✏️</span>
                Edit
              </button>
              <button onClick={handleDelete} className="menu-item menu-item-danger">
                <span className="menu-icon">🗑️</span>
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default EmployeeCard;
