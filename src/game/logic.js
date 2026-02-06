import { TOTAL_PLATES } from "./constants.js";

export const createPlates = () =>
  Array.from({ length: TOTAL_PLATES }, (_, index) => ({
    id: index + 1,
    owner: null,
    tokens: 0,
  }));

export const createPlayers = () => ({
  P1: { hand: 45 },
  P2: { hand: 45 },
});

export const getOpponent = (player) => (player === "P1" ? "P2" : "P1");

export const checkWinner = (players) => {
  if (players.P1.hand <= 0) return "P1";
  if (players.P2.hand <= 0) return "P2";
  return null;
};

export const evaluateReveal = (plates, firstId, secondId) => {
  const firstPlate = plates.find((plate) => plate.id === firstId);
  const secondPlate = plates.find((plate) => plate.id === secondId);
  if (!firstPlate || !secondPlate) return null;

  const counts = [firstPlate.tokens, secondPlate.tokens];
  return {
    ids: [firstId, secondId],
    counts,
    isMatch: counts[0] === counts[1],
  };
};

export const applyHandDelta = (players, player, delta) => ({
  ...players,
  [player]: {
    hand: players[player].hand + delta,
  },
});

export const createPalette = (count) =>
  Array.from({ length: count }, (_, index) => {
    const hue = Math.round((index * 360) / count);
    return `hsl(${hue} 80% 55%)`;
  });
