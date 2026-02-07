export const formatTime = (ms) => {
  if (ms < 1000) return `${ms} ms`;
  return `${(ms / 1000).toFixed(3)} s`;
};

export const getRandomDelay = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};
