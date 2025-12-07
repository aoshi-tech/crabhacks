import React from 'react';
import './Question.css';

const PlayTime = ({ value, onAnswer }) => {
  return (
    <div className="question-container">
      <h2>How long do you want the game to be?</h2>
      <div className="button-group">
        <button 
          className={`option-button ${value === 'Long' ? 'selected' : ''}`}
          onClick={() => onAnswer('Long')}
        >
          Long (1h+)
        </button>
        <button 
          className={`option-button ${value === 'Medium' ? 'selected' : ''}`}
          onClick={() => onAnswer('Medium')}
        >
          Medium (15m - 1h)
        </button>
        <button 
          className={`option-button ${value === 'Short' ? 'selected' : ''}`}
          onClick={() => onAnswer('Short')}
        >
          Short (15m or less)
        </button>
      </div>
    </div>
  );
};

export default PlayTime;

