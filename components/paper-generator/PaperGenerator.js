import React, { useState } from 'react';
import { database } from '../../services/firebase';
import { ref, get, push } from 'firebase/database';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/PaperGenerator.css';

const PaperGenerator = () => {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('CAT-1');
  const [units, setUnits] = useState(['unit1', 'unit2']);
  const [questionsPerUnit, setQuestionsPerUnit] = useState(2);
  const [generatedPaper, setGeneratedPaper] = useState(null);
  const { currentUser } = useAuth();

  const generatePaper = async () => {
    const allQuestions = [];
    
    for (const unit of units) {
      const questionsRef = ref(database, `questions/${subject}/${unit}`);
      const snapshot = await get(questionsRef);
      const unitQuestions = snapshot.val() || {};
      
      const questionArray = Object.entries(unitQuestions).map(([id, q]) => ({ id, ...q }));
      const shuffled = questionArray.sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, questionsPerUnit);
      
      allQuestions.push(...selected);
    }

    const paper = {
      subject,
      category,
      units,
      questions: allQuestions,
      generated_by: currentUser.uid,
      timestamp: Date.now()
    };

    const paperRef = ref(database, 'generated_papers');
    await push(paperRef, paper);
    
    setGeneratedPaper(paper);
  };

  return (
    <div className="paper-generator-container">
      <h2>Generate Question Paper</h2>
      
      <div className="generator-form">
        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="CAT-1">CAT-1</option>
            <option value="CAT-2">CAT-2</option>
            <option value="CAT-3">CAT-3</option>
            <option value="Mid-Semester">Mid-Semester</option>
            <option value="Model">Model Exam</option>
            <option value="Semester">Semester Exam</option>
          </select>
        </div>

        <div className="form-group">
          <label>Questions per Unit</label>
          <input
            type="number"
            value={questionsPerUnit}
            onChange={(e) => setQuestionsPerUnit(parseInt(e.target.value))}
            min="1"
          />
        </div>

        <button onClick={generatePaper} className="generate-button">
          Generate Paper
        </button>
      </div>

      {generatedPaper && (
        <div className="paper-preview">
          <h3>{generatedPaper.subject} - {generatedPaper.category}</h3>
          {generatedPaper.questions.map((q, index) => (
            <div key={index} className="preview-question">
              <p><strong>Q{index + 1}.</strong> {q.question}</p>
              <span className="marks-badge">[{q.marks} marks]</span>
            </div>
          ))}
          <button className="download-button">Download PDF</button>
        </div>
      )}
    </div>
  );
};

export default PaperGenerator;
