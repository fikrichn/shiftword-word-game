// scoring.js — points, lives and the combo for SHIFTWORD.
//
// One job: keep the score. A correct guess earns 100 points times the
// combo (x1, x2, x3, x4, then x5), and the combo climbs by one after each
// correct guess, up to x5. A wrong guess costs one life and resets the
// combo. A hint costs 50 points. Skipping a round costs one life and
// resets the combo. A perfect game — six correct guesses in a row — is
// 100 + 200 + 300 + 400 + 500 + 500 = 2,000 points.

const POINTS_PER_CORRECT = 100;
const MAX_COMBO = 5;
const HINT_COST = 50;
const ROUNDS_PER_GAME = 6;
const STARTING_LIVES = 3;

/** A fresh scoreboard for one game. */
function createScorer() {
  return {
    score: 0,
    lives: STARTING_LIVES,
    combo: 1,
    bestCombo: 1,
    correct: 0,
    played: 0,
  };
}

/** The points a correct guess earns right now, before the combo climbs. */
function pointsForCorrect(scorer) {
  return POINTS_PER_CORRECT * scorer.combo;
}

/** Record a correct guess: add the points, climb the combo, count it. */
function awardCorrect(scorer) {
  const earned = pointsForCorrect(scorer);
  scorer.score += earned;
  scorer.correct++;
  scorer.played++;
  if (scorer.combo < MAX_COMBO) scorer.combo++;
  if (scorer.combo > scorer.bestCombo) scorer.bestCombo = scorer.combo;
  return earned;
}

/** Record a wrong guess: lose one life, the combo falls back to x1. */
function penalizeWrong(scorer) {
  scorer.lives--;
  scorer.combo = 1;
  scorer.played++;
}

/** Record a skipped round: lose one life, the combo falls back to x1. */
function penalizeSkip(scorer) {
  scorer.lives--;
  scorer.combo = 1;
  scorer.played++;
}

/**
 * Buy the hint for a round: 50 points, the score never dropping below
 * zero. The hint is always available, even on the first round.
 */
function buyHint(scorer) {
  scorer.score = Math.max(0, scorer.score - HINT_COST);
  return true;
}

/** True when the game is over: no lives left, or every round played. */
function isGameOver(scorer) {
  return scorer.lives <= 0 || scorer.played >= ROUNDS_PER_GAME;
}
