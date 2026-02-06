import test from "node:test";
import assert from "node:assert/strict";

import {
  applyHandDelta,
  checkWinner,
  createPlates,
  evaluateReveal,
  getOpponent,
} from "../src/game/logic.js";

test("getOpponent returns the opposite player", () => {
  assert.equal(getOpponent("P1"), "P2");
  assert.equal(getOpponent("P2"), "P1");
});

test("checkWinner decides winner when hand reaches zero or less", () => {
  assert.equal(checkWinner({ P1: { hand: 0 }, P2: { hand: 5 } }), "P1");
  assert.equal(checkWinner({ P1: { hand: 3 }, P2: { hand: -1 } }), "P2");
  assert.equal(checkWinner({ P1: { hand: 2 }, P2: { hand: 4 } }), null);
});

test("evaluateReveal returns match metadata for chosen plates", () => {
  const plates = createPlates();
  plates[0].tokens = 3;
  plates[1].tokens = 3;

  const reveal = evaluateReveal(plates, 1, 2);

  assert.deepEqual(reveal, {
    ids: [1, 2],
    counts: [3, 3],
    isMatch: true,
  });
});

test("evaluateReveal marks mismatch when token counts differ", () => {
  const plates = createPlates();
  plates[0].tokens = 2;
  plates[4].tokens = 7;

  const reveal = evaluateReveal(plates, 1, 5);

  assert.equal(reveal.isMatch, false);
  assert.deepEqual(reveal.counts, [2, 7]);
});

test("applyHandDelta adjusts only targeted player hand", () => {
  const players = { P1: { hand: 10 }, P2: { hand: 12 } };
  const next = applyHandDelta(players, "P2", 2);

  assert.deepEqual(next, { P1: { hand: 10 }, P2: { hand: 14 } });
  assert.deepEqual(players, { P1: { hand: 10 }, P2: { hand: 12 } });
});
