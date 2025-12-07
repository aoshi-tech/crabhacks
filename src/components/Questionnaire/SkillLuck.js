import React, { useState } from 'react';
import './Question.css';

const SkillLuck = ({ value, onAnswer }) => {
  const [skill, setSkill] = useState(value || 5);

  const handleChange = (e) => {
    setSkill(parseInt(e.target.value));
  };

  const handleRelease = () => {
    onAnswer(skill);
  };

  return (
    <div className="question-container">
      <h2>What type of game would you like to play?</h2>
      <div className="slider-container">
        <div className="slider-labels-top">
          <span>All Luck</span>
          <span>All Skill</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          value={skill}
          onChange={handleChange}
          onMouseUp={handleRelease}
          onTouchEnd={handleRelease}
          className="slider"
        />
        <div className="slider-labels">
          <span>1</span>
          <span className="slider-value">{skill}</span>
          <span>10</span>
        </div>
      </div>
    </div>
  );
};

export default SkillLuck;

