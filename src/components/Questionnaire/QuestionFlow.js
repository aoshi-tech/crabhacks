import React, { useState } from 'react';
import PlayerCount from './PlayerCount';
import SkillLuck from './SkillLuck';
import FunCompetitive from './FunCompetitive';
import PlayTime from './PlayTime';
import AgeRange from './AgeRange';
import Setting from './Setting';
import Pace from './Pace';
import { findMatchingGames } from '../../utils/gameMatcher';
import { addToHistory, getCurrentUser } from '../../utils/auth';
import GameResults from '../Results/GameResults';
import './QuestionFlow.css';

const QuestionFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    playerCount: 1,
    skillLuck: 5,
    funCompetitive: null,
    playTime: null,
    age: 1,
    setting: null,
    pace: null
  });
  const [results, setResults] = useState(null);

  const questions = [
    { component: PlayerCount, key: 'playerCount' },
    { component: SkillLuck, key: 'skillLuck' },
    { component: FunCompetitive, key: 'funCompetitive' },
    { component: PlayTime, key: 'playTime' },
    { component: AgeRange, key: 'age' },
    { component: Setting, key: 'setting' },
    { component: Pace, key: 'pace' }
  ];

  const handleAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Last question - find games
      handleSubmit({ ...answers, [key]: value });
    }
  };

  const handleSubmit = async (finalAnswers) => {
    const matchingGames = await findMatchingGames(finalAnswers);
    setResults(matchingGames);
    
    // Save to history
    const username = getCurrentUser();
    if (username) {
      addToHistory(username, {
        preferences: finalAnswers,
        games: matchingGames,
        date: new Date().toISOString()
      });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  if (results) {
    return <GameResults games={results} preferences={answers} onReset={() => {
      setCurrentStep(0);
      setAnswers({
        playerCount: 1,
        skillLuck: 5,
        funCompetitive: null,
        playTime: null,
        age: 1,
        setting: null,
        pace: null
      });
      setResults(null);
    }} />;
  }

  const CurrentQuestion = questions[currentStep].component;
  const questionKey = questions[currentStep].key;

  return (
    <div className="question-flow">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
        />
      </div>
      
      {currentStep > 0 && (
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
      )}
      
      <CurrentQuestion
        value={answers[questionKey]}
        onAnswer={(value) => handleAnswer(questionKey, value)}
        age={answers.age}
      />
    </div>
  );
};

export default QuestionFlow;

