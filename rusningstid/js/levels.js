// Level 71 "Rusningstid" from chrgu973/trainy, alone, as a Christmas puzzle.
const LEVELS = [{
  "id": "rusningstid",
  "name": "Rusningstid",
  "tip": "",
  "map": [
    "A....#2----e",
    "....c#1Y-3T#",
    ".....#T|#|##",
    "d.Y-Y--Y#1-B",
    ".....T#|#T##",
    "..c..##|##T#",
    "a....T#1---b"
  ],
  "start": "E",
  "goal": "W",
  "train": {
    "wagons": 1
  },
  "train2": {
    "start": "E",
    "goal": "W",
    "wagons": 1
  },
  "train3": {
    "start": "E",
    "goal": "W",
    "wagons": 1
  },
  "switches": [
    {
      "at": [
        2,
        3
      ],
      "stem": "E",
      "a": "N",
      "b": "S",
      "merge": true
    },
    {
      "at": [
        4,
        3
      ],
      "stem": "E",
      "a": "W",
      "b": "N",
      "merge": true
    },
    {
      "at": [
        7,
        3
      ],
      "stem": "W",
      "a": "N",
      "b": "S"
    },
    {
      "at": [
        7,
        1
      ],
      "stem": "S",
      "a": "E",
      "b": "W"
    }
  ],
  "inv": {
    "straight": 6,
    "curve": 11,
    "cross": 2
  },
  "world": "city"
}];

if (typeof module !== "undefined") module.exports = LEVELS;
