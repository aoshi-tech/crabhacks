import React, { useState } from 'react';
import './Question.css';

const PlayerCount = ({ value, onAnswer }) => {
  const [count, setCount] = useState(value || 1);

  const handleChange = (e) => {
    const newValue = parseInt(e.target.value);
    if (newValue < 9) {
      setCount(newValue);
    } else {
      setCount('Unlimited');
    }
  };

  const handleRelease = () => {
    if (count !== 'Unlimited' && parseInt(count) >= 9) {
      onAnswer('Unlimited');
    } else {
      onAnswer(count);
    }
  };

  return (
    <div className="question-container">
      <h2>How many people do you have?</h2>
      <div className="slider-container">
        <input
          type="range"
          min="1"
          max="10"
          value={count === 'Unlimited' ? 10 : count}
          onChange={handleChange}
          onMouseUp={handleRelease}
          onTouchEnd={handleRelease}
          className="slider"
        />
        <div className="slider-labels">
          <span>1</span>
          <span className="slider-value">{count === 'Unlimited' ? 'Unlimited' : count}</span>
          <span>Unlimited</span>
        </div>
      </div>
    </div>
  );
};

export default PlayerCount;

