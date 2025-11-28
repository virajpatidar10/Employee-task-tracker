import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">Task Tracker</h1>
        <nav className="nav">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Dashboard
          </Link>
          <Link to="/employees" className={location.pathname === '/employees' ? 'active' : ''}>
            Employees
          </Link>
          <Link to="/tasks" className={location.pathname.startsWith('/tasks') ? 'active' : ''}>
            Tasks
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
