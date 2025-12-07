import React from 'react';
import './Question.css';

const Setting = ({ value, onAnswer, age }) => {
  const allSettings = [
    'Just waiting',
    'Mature Party',
    'Kid Party',
    'Drinking',
    'Car'
  ];

  // Filter out "Drinking" if age is less than 21 or is "Any" (age === 1)
  const settings = allSettings.filter(setting => {
    if (setting === 'Drinking') {
      return age >= 100;
    }
    return true;
  });

  return (
    <div className="question-container">
      <h2>What is your setting?</h2>
      <div className="button-group">
        {settings.map(setting => (
          <button
            key={setting}
            className={`option-button ${value === setting ? 'selected' : ''}`}
            onClick={() => onAnswer(setting)}
          >
            {setting}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Setting;

