import { useState, useEffect } from 'react';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from '../api/employees';
import EmployeeCard from '../components/EmployeeCard';
import Modal from '../components/Modal';
import './Employees.css';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'user' });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
    } catch (err) {
      console.error('Failed to load employees:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, formData);
      } else {
        await createEmployee(formData);
      }
      setModalOpen(false);
      setEditingEmployee(null);
      setFormData({ name: '', email: '', role: 'user' });
      loadEmployees();
    } catch (err) {
      alert('Failed to save employee');
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData({ name: employee.name, email: employee.email, role: employee.role });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this employee?')) return;
    try {
      await deleteEmployee(id);
      loadEmployees();
    } catch (err) {
      alert('Failed to delete employee');
    }
  };

  const openAddModal = () => {
    setEditingEmployee(null);
    setFormData({ name: '', email: '', role: 'user' });
    setModalOpen(true);
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="employees-page">
      <div className="page-header">
        <h1>Employees</h1>
        <button onClick={openAddModal} className="btn btn-primary">
          + Add Employee
        </button>
      </div>

      <div className="employees-grid">
        {employees.map(emp => (
          <EmployeeCard 
            key={emp.id} 
            employee={emp}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={editingEmployee ? 'Edit Employee' : 'Add Employee'}
      >
        <form onSubmit={handleSubmit} className="employee-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">
            {editingEmployee ? 'Update' : 'Create'}
          </button>
        </form>
      </Modal>
    </div>
  );
}

export default Employees;
