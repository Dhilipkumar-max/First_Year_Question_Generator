import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/Dashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const cards = [
    { title: 'Manage Departments', icon: '🏢', path: '/departments' },
    { title: 'Manage Subjects', icon: '📖', path: '/subjects' },
    { title: 'Generate Question Paper', icon: '📝', path: '/generate' },
    { title: 'View Generated Papers', icon: '📋', path: '/papers' },
    { title: 'Analytics', icon: '📊', path: '/analytics' }
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button onClick={logout} className="logout-button">Logout</button>
      </header>
      
      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <div key={index} className="dashboard-card" onClick={() => navigate(card.path)}>
            <div className="card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
