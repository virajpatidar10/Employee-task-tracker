import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../api/dashboard';
import Chart from '../components/Chart';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError('Failed to load dashboard stats');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!stats) return null;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <div className="stat-value">{stats.totalTasks}</div>
        </div>
        
        <div className="stat-card">
          <h3>Completed</h3>
          <div className="stat-value">{stats.completedTasks}</div>
        </div>
        
        <div className="stat-card">
          <h3>Completion Rate</h3>
          <div className="stat-value">{stats.completionRate}%</div>
        </div>
      </div>

      <div className="chart-section">
        <h2>Tasks by Status</h2>
        <Chart data={stats.tasksByStatus} />
      </div>

      <div className="quick-links">
        <Link to="/tasks" className="btn btn-primary">View All Tasks</Link>
        <Link to="/employees" className="btn btn-secondary">Manage Employees</Link>
      </div>
    </div>
  );
}

export default Dashboard;
