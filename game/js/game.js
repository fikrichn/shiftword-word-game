// game.js — the screen flow and player input for SHIFTWORD.
//
// One job: run the game on the page. It owns the four screens (how to
// play, play, round end, final score), the heads-up display, and every
// button and key press. The word rules live in shift-check.js, the points
// in scoring.js, the deck in rounds.js, and the words in words.js.
//
// Screenshot modes: game/index.html?shot=howto shows the rules, ?shot=play
// a live round, ?shot=end the end of a round, ?shot=final the final score.
// Every mode uses the fixed demo round, EARTH -> HEART.

const SCREENS = ["howto", "play", "roundend", "final"];

let deck = [];
let roundIndex = 0;
let scorer = createScorer();
let hintUsedThisRound = false;
let lastEarned = 0;
let lastRoundSkipped = false;

/** Show one screen, hide the other three. */
function showScreen(name) {
  for (const screen of SCREENS) {
    document.getElementById("screen-" + screen).hidden = screen !== name;
  }
}

/** The pair the player is solving right now. */
function currentPair() {
  return deck[roundIndex];
}

/** Paint the heads-up display: round, score, lives and combo. */
function renderHud() {
  const roundText = "Round " + Math.min(roundIndex + 1, ROUNDS_PER_GAME) + " of " + ROUNDS_PER_GAME;
  const scoreText = "Score " + scorer.score;
  const livesText =
    "♥".repeat(Math.max(0, scorer.lives)) + "♡".repeat(Math.max(0, STARTING_LIVES - scorer.lives));
  const comboText = "Combo ×" + scorer.combo;
  // The play screen and the round-end screen each carry a copy of the HUD.
  const pairs = [
    ["hud-round", roundText],
    ["hud-score", scoreText],
    ["hud-lives", livesText],
    ["hud-combo", comboText],
    ["hud-round-end", roundText],
    ["hud-score-end", scoreText],
    ["hud-lives-end", livesText],
    ["hud-combo-end", comboText],
  ];
  for (const [id, text] of pairs) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
}

/** Paint the letter tiles of the start word. */
function renderTiles(word) {
  const tiles = document.getElementById("start-tiles");
  tiles.innerHTML = "";
  for (const letter of word) {
    const tile = document.createElement("span");
    tile.className = "tile";
    tile.textContent = letter;
    tiles.appendChild(tile);
  }
}

/** Say something to the player under the guess box. */
function say(message, kind) {
  const feedback = document.getElementById("feedback");
  feedback.textContent = message;
  feedback.className = "feedback " + (kind || "");
}

/** Set up the current round: tiles, clue, a fresh input and buttons. */
function renderRound() {
  const pair = currentPair();
  hintUsedThisRound = false;
  renderHud();
  renderTiles(pair.start);
  document.getElementById("clue-text").textContent = pair.clue;
  document.getElementById("hint-line").textContent = "";
  const input = document.getElementById("guess-input");
  input.value = "";
  input.maxLength = pair.start.length;
  input.placeholder = "Type the new word…";
  input.disabled = false;
  document.getElementById("guess-btn").disabled = false;
  document.getElementById("hint-btn").disabled = false;
  document.getElementById("skip-btn").disabled = false;
  say("Move ONE letter to make the word in the clue.", "");
  showScreen("play");
  input.focus();
}

/** Start a fresh game: a new deck, a fresh score, round one. */
function startGame() {
  deck = buildDeck(WORD_PAIRS, ROUNDS_PER_GAME);
  roundIndex = 0;
  scorer = createScorer();
  renderRound();
}

/** Where the moved letter lands in the target word, for highlighting it. */
function movedPosition(start, target) {
  for (let out = 0; out < start.length; out++) {
    const moved = start[out];
    const rest = start.slice(0, out) + start.slice(out + 1);
    for (let at = 0; at <= rest.length; at++) {
      if (at === out) continue;
      if (rest.slice(0, at) + moved + rest.slice(at) === target) {
        return { letter: moved, at: at };
      }
    }
  }
  return { letter: "", at: -1 };
}

/** Paint "EARTH → HEART" with the moved letter in the target highlighted. */
function renderMove(start, target) {
  const spot = movedPosition(start, target);
  const move = document.getElementById("roundend-move");
  move.innerHTML = "";
  const from = document.createElement("span");
  from.className = "move-word";
  from.textContent = start;
  move.appendChild(from);
  const arrow = document.createElement("span");
  arrow.className = "move-arrow";
  arrow.textContent = " → ";
  move.appendChild(arrow);
  const to = document.createElement("span");
  to.className = "move-word";
  for (let i = 0; i < target.length; i++) {
    const letter = document.createElement("span");
    if (i === spot.at) letter.className = "moved-letter";
    letter.textContent = target[i];
    to.appendChild(letter);
  }
  move.appendChild(to);
}

/** Show the round-end screen after a correct guess or a skip. */
function showRoundEnd() {
  const pair = currentPair();
  renderHud();
  renderMove(pair.start, pair.target);
  const title = document.getElementById("roundend-title");
  const points = document.getElementById("roundend-points");
  if (lastRoundSkipped) {
    title.textContent = "Skipped — the word was " + pair.target;
    points.textContent = "−1 life · Score " + scorer.score;
  } else {
    title.textContent = "Correct! " + pair.target + " — " + pair.clue;
    points.textContent = "+" + lastEarned + " points · Score " + scorer.score;
  }
  document.getElementById("next-btn").textContent =
    roundIndex + 1 >= ROUNDS_PER_GAME || scorer.lives <= 0 ? "See final score" : "Next round";
  showScreen("roundend");
}

/** Show the final score screen at the end of the game. */
function showFinal() {
  renderHud();
  document.getElementById("final-score").textContent = scorer.score;
  document.getElementById("final-stats").textContent =
    scorer.correct + " of " + ROUNDS_PER_GAME + " words correct · Best combo ×" + scorer.bestCombo;
  const message = document.getElementById("final-message");
  if (scorer.score >= 2000) {
    message.textContent = "Perfect run! Every word, every combo — flawless shifting.";
  } else if (scorer.correct >= 5) {
    message.textContent = "So close to perfect — one more shift and it is yours.";
  } else if (scorer.correct >= 3) {
    message.textContent = "Good shifting! The words are starting to slide into place.";
  } else {
    message.textContent = "Keep shifting — every letter has somewhere to go.";
  }
  showScreen("final");
}

/** Move on from the round-end screen: next round, or the final score. */
function nextRound() {
  roundIndex++;
  if (roundIndex >= ROUNDS_PER_GAME || scorer.lives <= 0) {
    showFinal();
  } else {
    renderRound();
  }
}

/** Read the player's guess: letters only, upper case, no spaces. */
function readGuess() {
  return document.getElementById("guess-input").value.toUpperCase().replace(/[^A-Z]/g, "");
}

/** The Guess button (or Enter): judge one guess. */
function submitGuess() {
  const pair = currentPair();
  const guess = readGuess();
  if (guess.length === 0) {
    say("Type a word first.", "bad");
    return;
  }
  if (guess.length !== pair.start.length) {
    say("Use the same letters — type a word of " + pair.start.length + " letters.", "bad");
    return;
  }
  if (!isSingleMove(pair.start, guess)) {
    say("Not a single move — move ONE letter only. Same letters, one letter to a new spot.", "bad");
    return;
  }
  if (guess !== pair.target) {
    penalizeWrong(scorer);
    renderHud();
    if (scorer.lives <= 0) {
      showFinal();
      return;
    }
    say("Good move, wrong word — the clue points somewhere else. −1 life.", "bad");
    document.getElementById("guess-input").value = "";
    document.getElementById("guess-input").focus();
    return;
  }
  lastEarned = awardCorrect(scorer);
  lastRoundSkipped = false;
  showRoundEnd();
}

/** The Hint button: name the moving letter for 50 points. */
function useHint() {
  if (hintUsedThisRound) {
    say("The hint for this round is already on the table.", "hint");
    return;
  }
  const pair = currentPair();
  buyHint(scorer);
  hintUsedThisRound = true;
  renderHud();
  const letter = movedLetter(pair.start, pair.target);
  document.getElementById("hint-line").textContent = "The letter that moves is “" + letter + "”.";
  document.getElementById("hint-btn").disabled = true;
  say("Hint bought (−50 points). The moving letter is above — where does it go?", "hint");
}

/** The Skip button: give up this round for one life. */
function skipRound() {
  penalizeSkip(scorer);
  lastRoundSkipped = true;
  lastEarned = 0;
  showRoundEnd();
}

/** Wire every button and key once the page is ready. */
function wireUp() {
  document.getElementById("start-btn").addEventListener("click", startGame);
  document.getElementById("again-btn").addEventListener("click", startGame);
  document.getElementById("next-btn").addEventListener("click", nextRound);
  document.getElementById("guess-btn").addEventListener("click", submitGuess);
  document.getElementById("hint-btn").addEventListener("click", useHint);
  document.getElementById("skip-btn").addEventListener("click", skipRound);
  const input = document.getElementById("guess-input");
  input.addEventListener("input", () => {
    input.value = input.value.toUpperCase().replace(/[^A-Z]/g, "");
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") submitGuess();
  });
}

/**
 * Open the page in a screenshot mode (?shot=howto, play, end or final).
 * Every mode uses the fixed demo round, EARTH -> HEART, so the pictures
 * are stable from run to run.
 */
function openShotMode(mode) {
  if (mode === "play") {
    startGame();
  } else if (mode === "end") {
    startGame();
    lastEarned = awardCorrect(scorer);
    lastRoundSkipped = false;
    showRoundEnd();
  } else if (mode === "final") {
    deck = buildDeck(WORD_PAIRS, ROUNDS_PER_GAME);
    roundIndex = ROUNDS_PER_GAME - 1;
    scorer = createScorer();
    scorer.score = 2000;
    scorer.correct = ROUNDS_PER_GAME;
    scorer.played = ROUNDS_PER_GAME;
    scorer.bestCombo = MAX_COMBO;
    scorer.combo = MAX_COMBO;
    showFinal();
  } else {
    showScreen("howto");
  }
}

wireUp();
openShotMode(new URLSearchParams(window.location.search).get("shot") || "howto");
