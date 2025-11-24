import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import TeacherDashboard from './TeacherDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard = () => {
  const { userRole } = useAuth();

  return userRole === 'admin' ? <AdminDashboard /> : <TeacherDashboard />;
};

export default Dashboard;
