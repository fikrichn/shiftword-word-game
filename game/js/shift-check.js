// shift-check.js — the one rule of SHIFTWORD: move exactly one letter.
//
// One job: decide whether a guess is a legal single-letter move of the
// start word. A legal move takes one letter out of the start word and puts
// it back in a different spot, keeping every letter. Swapping two letters
// is NOT a single move (CARE -> RACE and STOP -> POST are both rejected),
// and neither is changing a letter or adding one.

/**
 * True when `a` and `b` hold the same letters, the same number of times.
 */
function sameLetters(a, b) {
  if (a.length !== b.length) return false;
  const counts = {};
  for (const ch of a) counts[ch] = (counts[ch] || 0) + 1;
  for (const ch of b) {
    if (!counts[ch]) return false;
    counts[ch]--;
  }
  return true;
}

/**
 * Every word reachable from `word` by moving exactly one letter to a new
 * spot. Moving a letter back to the place it came from gives the same word,
 * so the start word itself is never in the set.
 */
function singleMoveWords(word) {
  const results = new Set();
  for (let out = 0; out < word.length; out++) {
    const moved = word[out];
    const rest = word.slice(0, out) + word.slice(out + 1);
    for (let at = 0; at <= rest.length; at++) {
      if (at === out) continue; // the letter never left its spot
      const made = rest.slice(0, at) + moved + rest.slice(at);
      if (made !== word) results.add(made);
    }
  }
  return results;
}

/**
 * True when `guess` is a legal single-letter move of `start`: same letters,
 * and reachable by taking one letter out and putting it back elsewhere.
 */
function isSingleMove(start, guess) {
  if (typeof start !== "string" || typeof guess !== "string") return false;
  if (start.length !== guess.length) return false;
  if (!sameLetters(start, guess)) return false;
  if (start === guess) return false;
  return singleMoveWords(start).has(guess);
}

/**
 * The letter that moves to turn `start` into `target`, or null when the
 * pair is not a single move. Used by the hint: it names the letter, never
 * where it goes.
 */
function movedLetter(start, target) {
  if (!isSingleMove(start, target)) return null;
  for (let out = 0; out < start.length; out++) {
    const moved = start[out];
    const rest = start.slice(0, out) + start.slice(out + 1);
    for (let at = 0; at <= rest.length; at++) {
      if (at === out) continue;
      if (rest.slice(0, at) + moved + rest.slice(at) === target) return moved;
    }
  }
  return null;
}
