import React from 'react';

const ReactionBox = ({ gameState, onStart, onReact }) => {
  let message = '';
  let className = 'reaction-box';

  switch (gameState) {
    case 'idle':
      message = 'Click to Start';
      className += ' idle';
      break;
    case 'waiting':
      message = 'Wait for Green...';
      className += ' waiting';
      break;
    case 'ready':
      message = 'CLICK!';
      className += ' ready';
      break;
    case 'clicked':
      message = 'Good Job! Click to try again.';
      className += ' result';
      break;
    case 'early':
      message = 'Too Soon! Click to try again.';
      className += ' error';
      break;
    default:
      message = 'Error';
  }

  const handleClick = () => {
    if (gameState === 'idle' || gameState === 'clicked' || gameState === 'early') {
        onStart();
    } else {
        onReact();
    }
  };

  return (
    <div className={className} onMouseDown={handleClick}>
      <h1>{message}</h1>
    </div>
  );
};

export default ReactionBox;
