// rounds.js — picking the six rounds of one game of SHIFTWORD.
//
// One job: build the deck. Every game opens with the demo pair (EARTH ->
// HEART) so the first round is always the same, then five more pairs drawn
// at random from the rest of the list, never repeated within a game.

/** A shuffled copy of an array (Fisher-Yates). */
function shuffled(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * The deck for one game: the demo pair first, then `count - 1` other pairs
 * picked at random, no repeats. The demo pair itself is left out of the
 * random draw, so it appears exactly once.
 */
function buildDeck(pairs, count) {
  const rest = pairs.filter((pair) => pair.start !== DEMO_PAIR.start);
  const picked = shuffled(rest).slice(0, count - 1);
  return [DEMO_PAIR].concat(picked);
}
