import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/Dashboard.css';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const cards = [
    { title: 'Add Question', icon: '➕', path: '/add-question' },
    { title: 'Upload PDF/Excel', icon: '📄', path: '/upload' },
    { title: 'My Question Bank', icon: '📚', path: '/question-bank' },
    { title: 'Generate Paper', icon: '📝', path: '/generate' }
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Teacher Dashboard</h1>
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

export default TeacherDashboard;
