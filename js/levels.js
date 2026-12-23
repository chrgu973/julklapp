// Level 42 "Fjälltåget" from chrgu973/trainy, alone, as a Christmas puzzle.
const LEVELS = [{
  "id": "fjalltaget",
  "name": "Fjälltåget",
  "tip": "Det blå tåget är tungt och orkar inte uppför backen. Båda tågen kör genom samma växlar.",
  "map": [
    "A.c.c....TT",
    ".......c.TT",
    ".........2B",
    ".....RTTR|T",
    "...Y-Y..YYT",
    "...|.|..||.",
    "...|.1--41b",
    "...1------a"
  ],
  "high": [
    "....^^^^^..",
    "....^^^^^..",
    "....^^^^^..",
    "...........",
    "...........",
    "...........",
    "...........",
    "..........."
  ],
  "start": "S",
  "goal": "W",
  "train": {
    "wagons": 2
  },
  "train2": {
    "start": "W",
    "goal": "W",
    "wagons": 3,
    "load": 1,
    "delay": 5
  },
  "ramps": [
    {
      "at": [
        5,
        3
      ],
      "up": "N"
    },
    {
      "at": [
        8,
        3
      ],
      "up": "N"
    }
  ],
  "switches": [
    {
      "at": [
        3,
        4
      ],
      "stem": "E",
      "a": "N",
      "b": "S",
      "merge": true
    },
    {
      "at": [
        5,
        4
      ],
      "stem": "W",
      "a": "N",
      "b": "S"
    },
    {
      "at": [
        8,
        4
      ],
      "stem": "E",
      "a": "N",
      "b": "S",
      "merge": true
    },
    {
      "at": [
        9,
        4
      ],
      "stem": "W",
      "a": "S",
      "b": "N"
    }
  ],
  "inv": {
    "straight": 12,
    "curve": 10
  },
  "world": "winter"
}];

if (typeof module !== "undefined") module.exports = LEVELS;
