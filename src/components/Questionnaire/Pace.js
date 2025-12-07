import React from 'react';
import './Question.css';

const Pace = ({ value, onAnswer }) => {
  return (
    <div className="question-container">
      <h2>What speed level?</h2>
      <div className="button-group">
        <button 
          className={`option-button ${value === 'Slow' ? 'selected' : ''}`}
          onClick={() => onAnswer('Slow')}
        >
          Slow
        </button>
        <button 
          className={`option-button ${value === 'Medium' ? 'selected' : ''}`}
          onClick={() => onAnswer('Medium')}
        >
          Medium
        </button>
        <button 
          className={`option-button ${value === 'Fast' ? 'selected' : ''}`}
          onClick={() => onAnswer('Fast')}
        >
          Fast
        </button>
        <button 
          className={`option-button ${value === 'Constant' ? 'selected' : ''}`}
          onClick={() => onAnswer('Constant')}
        >
          Constant
        </button>
      </div>
      <p className="constant-definition">
        Constant: Every player can always be playing (ex. the alphabet game)
      </p>
    </div>
  );
};

export default Pace;

