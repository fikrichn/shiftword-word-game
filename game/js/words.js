// words.js — the word list for SHIFTWORD.
//
// One job: hold the 60 start/target pairs and their clues. Each pair is a
// single-letter move: the target is made from the start word by taking one
// letter out and putting it back somewhere else. No pair repeats a start or
// a target, and every word is 3 to 6 letters long.
//
// The demo pair (EARTH -> HEART) is the first round of every game, so the
// opening screen is always the same.

const WORD_PAIRS = [
  { start: "ACRE", target: "CARE", clue: "Look after someone" },
  { start: "ACT", target: "CAT", clue: "A furry pet that purrs" },
  { start: "ALERT", target: "ALTER", clue: "Change something" },
  { start: "ALTER", target: "LATER", clue: "Not now, but after this" },
  { start: "ANGEL", target: "ANGLE", clue: "A corner where two lines meet" },
  { start: "ANGER", target: "RANGE", clue: "A row of mountains, or how far something reaches" },
  { start: "ARISE", target: "RAISE", clue: "Lift something up" },
  { start: "ARTS", target: "RATS", clue: "Small rodents with long tails" },
  { start: "ATE", target: "EAT", clue: "Have a meal" },
  { start: "BAKE", target: "BEAK", clue: "A bird's mouth" },
  { start: "BAKER", target: "BRAKE", clue: "Stop a car or bike" },
  { start: "BARE", target: "BEAR", clue: "A big furry animal in the forest" },
  { start: "BEARD", target: "BREAD", clue: "Baked food made from flour" },
  { start: "BEGIN", target: "BEING", clue: "A living creature" },
  { start: "BELOW", target: "ELBOW", clue: "The joint in the middle of your arm" },
  { start: "BLOW", target: "BOWL", clue: "A round dish for soup" },
  { start: "BOARD", target: "BROAD", clue: "Very wide" },
  { start: "BRAKE", target: "BREAK", clue: "Snap something in two" },
  { start: "CATER", target: "CRATE", clue: "A wooden box for packing" },
  { start: "CLOUD", target: "COULD", clue: "Was able to" },
  { start: "COIN", target: "ICON", clue: "A small picture on a screen" },
  { start: "DARE", target: "DEAR", clue: "Loved and precious" },
  { start: "DIET", target: "EDIT", clue: "Fix the words in a text" },
  { start: "EARN", target: "NEAR", clue: "Close by, not far" },
  { start: "EARTH", target: "HEART", clue: "It beats in your chest" },
  { start: "EAST", target: "SEAT", clue: "Something you sit on" },
  { start: "EAT", target: "TEA", clue: "A hot drink from leaves" },
  { start: "EVIL", target: "VEIL", clue: "A thin cloth that covers a face" },
  { start: "FEEL", target: "FLEE", clue: "Run away fast" },
  { start: "FORM", target: "FROM", clue: "Starting at this place" },
  { start: "GRIN", target: "RING", clue: "A circle you wear on a finger" },
  { start: "HATE", target: "HEAT", clue: "Hot air or warmth" },
  { start: "HINT", target: "THIN", clue: "Not thick, very slim" },
  { start: "HORSE", target: "SHORE", clue: "The land by the sea" },
  { start: "KEEN", target: "KNEE", clue: "The joint in the middle of your leg" },
  { start: "LOW", target: "OWL", clue: "A bird that hoots at night" },
  { start: "MALE", target: "MEAL", clue: "Food you eat at lunch or dinner" },
  { start: "MATE", target: "MEAT", clue: "Food from an animal" },
  { start: "NERVE", target: "NEVER", clue: "Not ever, not at any time" },
  { start: "NOW", target: "OWN", clue: "Belonging to you" },
  { start: "OUGHT", target: "TOUGH", clue: "Hard and strong, not easy" },
  { start: "OUTER", target: "ROUTE", clue: "The way you travel to a place" },
  { start: "PANEL", target: "PLANE", clue: "A flying machine with wings" },
  { start: "PARSE", target: "SPARE", clue: "Extra, kept for later use" },
  { start: "POST", target: "SPOT", clue: "A small round mark" },
  { start: "QUIET", target: "QUITE", clue: "Very, but not completely" },
  { start: "SALE", target: "SEAL", clue: "An animal that swims, or a stamp that closes" },
  { start: "SHOUT", target: "SOUTH", clue: "The opposite of north" },
  { start: "SIGN", target: "SING", clue: "Make music with your voice" },
  { start: "SINK", target: "SKIN", clue: "The outside of your body" },
  { start: "SPARE", target: "SPEAR", clue: "A long pointed weapon for throwing" },
  { start: "STAKE", target: "STEAK", clue: "A thick slice of beef" },
  { start: "STALE", target: "STEAL", clue: "Take something that is not yours" },
  { start: "STATE", target: "TASTE", clue: "What your tongue tells you about food" },
  { start: "STEAM", target: "TEAMS", clue: "Groups of players together" },
  { start: "STONE", target: "TONES", clue: "Different sounds or shades" },
  { start: "STOP", target: "TOPS", clue: "The highest parts of things" },
  { start: "THERE", target: "THREE", clue: "One more than two" },
  { start: "TRAIL", target: "TRIAL", clue: "A test in court, or a first try" },
  { start: "WAKE", target: "WEAK", clue: "Not strong, easy to break" },
];

// The pair every game opens with, so the first round is always the same.
const DEMO_PAIR = { start: "EARTH", target: "HEART", clue: "It beats in your chest" };
