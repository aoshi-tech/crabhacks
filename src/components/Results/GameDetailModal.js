import React from 'react';
import './GameDetailModal.css';

const GameDetailModal = ({ game, details, onClose }) => {
  if (!game) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{details.name}</h2>
        <p className="game-description">{details.description}</p>
        <div className="game-info-grid">
          <div className="info-item">
            <strong>Player Range:</strong> {details.details.playerRange}
          </div>
          <div className="info-item">
            <strong>Skill/Luck:</strong> {details.details.skillLuck}/10
          </div>
          <div className="info-item">
            <strong>Type:</strong> {details.details.type}
          </div>
          <div className="info-item">
            <strong>Play Time:</strong> {details.details.playTime}
          </div>
          <div className="info-item">
            <strong>Age Range:</strong> {details.details.ageRange}
          </div>
          <div className="info-item">
            <strong>Setting:</strong> {details.details.setting}
          </div>
          <div className="info-item">
            <strong>Pace:</strong> {details.details.pace}
          </div>
        </div>
        <div className="directions-section">
          <h3>How to Play</h3>
          <pre className="directions-text">{details.directions}</pre>
        </div>
      </div>
    </div>
  );
};

export default GameDetailModal;

