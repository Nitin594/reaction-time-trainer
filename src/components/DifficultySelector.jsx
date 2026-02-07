import React from 'react';

const DifficultySelector = ({ difficulty, setDifficulty }) => {
  const levels = {
    easy: { label: 'Easy', min: 2000, max: 5000 },
    medium: { label: 'Medium', min: 1000, max: 4000 },
    hard: { label: 'Hard', min: 500, max: 3000 },
  };

  const handleChange = (e) => {
    const selected = levels[e.target.value];
    setDifficulty(selected);
  };

  // Helper to find key from current difficulty object
  const getCurrentKey = () => {
    for (const [key, val] of Object.entries(levels)) {
      if (val.min === difficulty.min && val.max === difficulty.max) return key;
    }
    return 'medium';
  };

  return (
    <div className="difficulty-selector">
      <label htmlFor="difficulty">Difficulty: </label>
      <select 
        id="difficulty" 
        value={getCurrentKey()} 
        onChange={handleChange}
        disabled={false} // Could disable during active game if needed
      >
        {Object.entries(levels).map(([key, val]) => (
          <option key={key} value={key}>
            {val.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DifficultySelector;
