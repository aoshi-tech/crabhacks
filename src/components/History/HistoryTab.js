import React, { useState } from 'react';
import { getHistory, getCurrentUser } from '../../utils/auth';
import { getGameDetails } from '../../utils/gameDetails';
import GameDetailModal from '../Results/GameDetailModal';
import './HistoryTab.css';

const HistoryTab = () => {
  const username = getCurrentUser();
  const history = username ? getHistory(username) : [];
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedDetails, setSelectedDetails] = useState(null);

  if (!username) {
    return <div className="history-container">Please log in to view your history</div>;
  }

  if (history.length === 0) {
    return <div className="history-container">No recommendations yet. Start a search!</div>;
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
    <div className="history-container">
      <h2>Your Recommendation History</h2>
      <p className="history-instruction">Click on any game name to see details and instructions</p>
      <div className="history-list">
        {history.map((item, index) => (
          <div key={index} className="history-item">
            <div className="history-date">
              {new Date(item.timestamp).toLocaleString()}
            </div>
            <div className="history-preferences">
              <strong>Preferences:</strong>
              <ul>
                <li>Players: {item.preferences.playerCount}</li>
                <li>Skill/Luck: {item.preferences.skillLuck}/10</li>
                <li>Type: {item.preferences.funCompetitive}</li>
                <li>Play Time: {item.preferences.playTime}</li>
                <li>Age: {item.preferences.age === 1 ? 'Any' : item.preferences.age}</li>
                <li>Setting: {item.preferences.setting}</li>
                <li>Pace: {item.preferences.pace}</li>
              </ul>
            </div>
            <div className="history-games">
              <strong>Recommended Games ({item.games.length}):</strong>
              <ul>
                {item.games.map((game, idx) => (
                  <li key={idx}>
                    <span 
                      className="history-game-link"
                      onClick={() => handleGameClick(game)}
                    >
                      {game['Game Name']}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      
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

export default HistoryTab;

