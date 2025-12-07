import React, { useState } from 'react';
import { getGameDetails } from '../../utils/gameDetails';
import GameDetailModal from './GameDetailModal';
import './GameResults.css';

const GameResults = ({ games, preferences, onReset }) => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedDetails, setSelectedDetails] = useState(null);

  if (games.length === 0) {
    return (
      <div className="results-container">
        <h2>No games found matching your criteria</h2>
        <button className="reset-button" onClick={onReset}>
          Try Again
        </button>
      </div>
    );
  }

  const handleGameClick = (game) => {
    const details = getGameDetails(game);
    setSelectedGame(game);
    setSelectedDetails(details);
  };

  const handleCloseModal = () => {
    setSelectedGame(null);
    setSelectedDetails(null);
  };

  return (
    <div className="results-container">
      <h2>Recommended Games</h2>
      <p className="click-instruction">Click on any game to see details and how to play</p>
      <div className="games-list">
        {games.map((game, index) => (
          <div 
            key={index} 
            className="game-card"
            onClick={() => handleGameClick(game)}
          >
            <h3>{game['Game Name']}</h3>
            <div className="game-details">
              <p><strong>Player Range:</strong> {game['Player Range']}</p>
              <p><strong>Skill/Luck:</strong> {game['Skill/Luck Based (1-10)']}/10</p>
              <p><strong>Type:</strong> {game['Fun/Competitive']}</p>
              <p><strong>Play Time:</strong> {game['Play Time']}</p>
              <p><strong>Age Range:</strong> {game['Age Range']}</p>
              <p><strong>Setting:</strong> {game['Appropriate Setting']}</p>
              <p><strong>Pace:</strong> {game['Pace']}</p>
            </div>
            <div className="click-hint">Click for details →</div>
          </div>
        ))}
      </div>
      <button className="reset-button" onClick={onReset}>
        Get New Recommendations
      </button>
      
      {selectedGame && selectedDetails && (
        <GameDetailModal 
          game={selectedGame} 
          details={selectedDetails}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default GameResults;

