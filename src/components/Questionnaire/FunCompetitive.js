import React from 'react';
import './Question.css';

const FunCompetitive = ({ value, onAnswer }) => {
  return (
    <div className="question-container">
      <h2>What style of game?</h2>
      <div className="button-group">
        <button 
          className={`option-button ${value === 'Fun' ? 'selected' : ''}`}
          onClick={() => onAnswer('Fun')}
        >
          Fun
        </button>
        <button 
          className={`option-button ${value === 'Competitive' ? 'selected' : ''}`}
          onClick={() => onAnswer('Competitive')}
        >
          Competitive
        </button>
      </div>
    </div>
  );
};

export default FunCompetitive;

