import React, { useState, useEffect } from 'react';
import { database } from '../../services/firebase';
import { ref, get, remove } from 'firebase/database';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/QuestionBank.css';

const QuestionBank = () => {
  const [questions, setQuestions] = useState({});
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('unit1');
  const { currentUser } = useAuth();

  useEffect(() => {
    if (selectedSubject) {
      loadQuestions();
    }
  }, [selectedSubject, selectedUnit]);

  const loadQuestions = async () => {
    const questionsRef = ref(database, `questions/${selectedSubject}/${selectedUnit}`);
    const snapshot = await get(questionsRef);
    setQuestions(snapshot.val() || {});
  };

  const handleDelete = async (questionId) => {
    if (window.confirm('Delete this question?')) {
      const questionRef = ref(database, `questions/${selectedSubject}/${selectedUnit}/${questionId}`);
      await remove(questionRef);
      loadQuestions();
    }
  };

  return (
    <div className="question-bank-container">
      <h2>My Question Bank</h2>
      
      <div className="filters">
        <input
          type="text"
          placeholder="Enter subject name"
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
        />
        
        <select value={selectedUnit} onChange={(e) => setSelectedUnit(e.target.value)}>
          {[1, 2, 3, 4, 5].map(u => (
            <option key={u} value={`unit${u}`}>Unit {u}</option>
          ))}
        </select>
      </div>

      <div className="questions-list">
        {Object.entries(questions).map(([id, q]) => (
          <div key={id} className="question-card">
            <div className="question-content">
              <p>{q.question}</p>
              <div className="question-meta">
                <span className="badge">{q.marks} marks</span>
                <span className="badge">{q.difficulty}</span>
              </div>
            </div>
            <button onClick={() => handleDelete(id)} className="delete-button">🗑️</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionBank;
