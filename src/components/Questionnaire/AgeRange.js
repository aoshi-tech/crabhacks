import React, { useState } from 'react';
import './Question.css';

const AgeRange = ({ value, onAnswer }) => {
  const [age, setAge] = useState(value === 1 && value !== 'any' ? 1 : (value || 1));

  const handleChange = (e) => {
    setAge(parseInt(e.target.value));
  };

  const handleRelease = () => {
    onAnswer(age);
  };

  const handleAny = () => {
    setAge(1);
    onAnswer(1);
  };

  return (
    <div className="question-container">
      <h2>What age is this for?</h2>
      <div className="slider-container">
        <input
          type="range"
          min="1"
          max="100"
          value={age}
          onChange={handleChange}
          onMouseUp={handleRelease}
          onTouchEnd={handleRelease}
          className="slider"
        />
        <div className="slider-labels">
          <span>1</span>
          <span className="slider-value">{age}</span>
          <span>100</span>
        </div>
      </div>
      <button className="any-button" onClick={handleAny}>
        Any
      </button>
    </div>
  );
};

export default AgeRange;

