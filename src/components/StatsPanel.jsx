import React from 'react';
import { formatTime } from '../utils/timeHelpers';

const StatsPanel = ({ reactionTime, bestTime, averageTime }) => {
  return (
    <div className="stats-panel">
      <div className="stat-item">
        <h3>Last Time</h3>
        <p>{reactionTime ? formatTime(reactionTime) : '-'}</p>
      </div>
      <div className="stat-item">
        <h3>Best Time</h3>
        <p>{bestTime ? formatTime(bestTime) : '-'}</p>
      </div>
      <div className="stat-item">
        <h3>Average</h3>
        <p>{averageTime ? formatTime(averageTime) : '-'}</p>
      </div>
    </div>
  );
};

export default StatsPanel;
