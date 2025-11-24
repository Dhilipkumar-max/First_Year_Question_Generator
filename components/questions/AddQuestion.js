import React, { useState } from 'react';
import { database } from '../../services/firebase';
import { ref, push } from 'firebase/database';
import { useAuth } from '../../contexts/AuthContext';
import voiceService from '../../services/voiceService';
import '../../styles/AddQuestion.css';

const AddQuestion = () => {
  const [question, setQuestion] = useState('');
  const [marks, setMarks] = useState('2');
  const [difficulty, setDifficulty] = useState('easy');
  const [unit, setUnit] = useState('unit1');
  const [subject, setSubject] = useState('');
  const [isListening, setIsListening] = useState(false);
  const { currentUser } = useAuth();

  const handleVoiceInput = () => {
    if (isListening) {
      voiceService.stopListening();
      setIsListening(false);
    } else {
      voiceService.startListening(
        (transcript) => setQuestion(transcript),
        () => setIsListening(false)
      );
      setIsListening(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const questionData = {
      question,
      marks: parseInt(marks),
      difficulty,
      type: `${marks}-mark`,
      added_by: currentUser.uid,
      voice_added: isListening,
      timestamp: Date.now()
    };

    const questionRef = ref(database, `questions/${subject}/${unit}`);
    await push(questionRef, questionData);
    
    setQuestion('');
    alert('Question added successfully!');
  };

  return (
    <div className="add-question-container">
      <h2>Add Question</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Unit</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value)}>
            {[1, 2, 3, 4, 5].map(u => (
              <option key={u} value={`unit${u}`}>Unit {u}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Question</label>
          <div className="question-input-wrapper">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows="4"
              required
            />
            <button
              type="button"
              className={`voice-button ${isListening ? 'listening' : ''}`}
              onClick={handleVoiceInput}
            >
              🎤
            </button>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Marks</label>
            <select value={marks} onChange={(e) => setMarks(e.target.value)}>
              <option value="2">2</option>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="13">13</option>
            </select>
          </div>

          <div className="form-group">
            <label>Difficulty</label>
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        <button type="submit" className="submit-button">Add Question</button>
      </form>
    </div>
  );
};

export default AddQuestion;
