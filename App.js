import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/auth/Login';
import Dashboard from './components/dashboard/Dashboard';
import AddQuestion from './components/questions/AddQuestion';
import QuestionBank from './components/questions/QuestionBank';
import PaperGenerator from './components/paper-generator/PaperGenerator';
import './App.css';

const PrivateRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
};

function AppRoutes() {
  const { currentUser } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={currentUser ? <Navigate to="/" /> : <Login />} />
      <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/add-question" element={<PrivateRoute><AddQuestion /></PrivateRoute>} />
      <Route path="/question-bank" element={<PrivateRoute><QuestionBank /></PrivateRoute>} />
      <Route path="/generate" element={<PrivateRoute><PaperGenerator /></PrivateRoute>} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
