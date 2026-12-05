# SHIFTWORD

[![make.fun competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/fikrichn/shiftword-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/fikrichn/shiftword-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Move one letter, make a new word.**

SHIFTWORD is a small, complete word game with one twist: take the start word
and move **exactly one letter** to a new spot. Same letters, new word. Read
the clue for the new word and type it. EARTH becomes HEART — move the H to
the front and a planet turns into something that beats in your chest.

This is not Wordle and not a word ladder: no letter ever changes. And a swap
of two letters does not count — CARE → RACE is no move at all, while
CARE → ACRE is.

## How a game goes

- 6 rounds, 3 lives, 60 word pairs in the deck (never repeated in a game).
- A correct guess scores **100 × your combo** (×1 up to ×5). A wrong guess
  costs 1 life and resets the combo.
- **Hint (−50 points)** reveals the letter that moves. **Skip** costs 1 life.
- A perfect run — six correct guesses in a row — is **2,000 points**.
- Keyboard (type + Enter) and mouse both work.

## How to run it

No install, no network, no build step. Serve the `game/` folder with any
static server and open `index.html`:

```sh
node serve.ts
# then open http://localhost:8080/
```

Or serve `game/` with any other static server (`python3 -m http.server`,
`npx serve`, …) — the game also opens straight from `file://`.

## Files

- `game/index.html` — the page and its four screens (how to play, play,
  round end, final score).
- `game/css/theme.css` — the ink-on-paper look: dark navy page, cream card,
  amber accents, system fonts only.
- `game/js/words.js` — the 60 word pairs and their clues.
- `game/js/shift-check.js` — the one rule: is this guess a single-letter move?
- `game/js/scoring.js` — points, lives and the combo.
- `game/js/rounds.js` — picking the six rounds of a game.
- `game/js/game.js` — the screen flow and player input.
- `main.ts` — copies `game/` and `screenshots/` to the output directory and
  writes `dossier.json` with the kit's dossier library.
- `screenshots/` — four real renders of the game (how to play, a live round,
  a round end, the final score).

---

Built for the [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) bounty on [make.fun](https://make.fun).
