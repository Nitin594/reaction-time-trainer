import React, { useState, useEffect, useRef } from 'react';
import ReactionBox from './components/ReactionBox';
import StatsPanel from './components/StatsPanel';
import DifficultySelector from './components/DifficultySelector';
import { getRandomDelay } from './utils/timeHelpers';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('idle'); // idle, waiting, ready, clicked, early
  const [startTime, setStartTime] = useState(null);
  const [reactionTime, setReactionTime] = useState(null);
  const [bestTime, setBestTime] = useState(localStorage.getItem('bestTime') || null);
  const [difficulty, setDifficulty] = useState({ label: 'Medium', min: 1000, max: 4000 });
  
  // Calculate average
  const [history, setHistory] = useState([]);

  const averageTime = history.length > 0 
    ? history.reduce((a, b) => a + b, 0) / history.length 
    : null;

  const timerRef = useRef(null);

  useEffect(() => {
    if (bestTime) {
      localStorage.setItem('bestTime', bestTime);
    }
  }, [bestTime]);

  const handleStart = () => {
    setGameState('waiting');
    setReactionTime(null);
    
    const delay = getRandomDelay(difficulty.min, difficulty.max);
    
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setGameState('ready');
      setStartTime(Date.now());
    }, delay);
  };

  const handleRunningClick = () => {
    if (gameState === 'waiting') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setGameState('early');
      return;
    }

    if (gameState === 'ready') {
      const endTime = Date.now();
      const duration = endTime - startTime;
      setReactionTime(duration);
      setGameState('clicked');
      setHistory(prev => [...prev, duration]);
      
      if (!bestTime || duration < bestTime) {
        setBestTime(duration);
      }
    }
  };

  const resetGame = () => {
      setGameState('idle');
      setReactionTime(null);
      if(timerRef.current) clearTimeout(timerRef.current);
  };
  
  // We need to pass a specific handler to ReactionBox depending on state, 
  // but cleaner to have ReactionBox handle the conditional logic or just pass two handlers.
  // In ReactionBox: onClick = (gameState === 'idle'...) ? onStart : onReact

  return (
    <div className="app-container">
      <h1>Reaction Time Trainer</h1>
      
      <DifficultySelector difficulty={difficulty} setDifficulty={setDifficulty} />
      
      <StatsPanel 
        reactionTime={reactionTime} 
        bestTime={bestTime} 
        averageTime={averageTime}
      />

      <div className="game-area" onMouseDown={(e) => {
          // If the click is on the game area but outside the box (if box is small), we might want to handle it.
          // But ReactionBox covers the area.
          if(gameState === 'waiting' || gameState === 'ready') {
             handleRunningClick();
          } else if (gameState === 'idle' || gameState === 'clicked' || gameState === 'early') {
             handleStart();
          }
      }}>
         <ReactionBox 
            gameState={gameState} 
            onStart={handleStart} 
            onReact={handleRunningClick}
         />
      </div>
      
      <p className="instruction">Click anywhere in the colored box.</p>
    </div>
  );
}

export default App;
