// Writes the game's music, apart from campus.mp3 and airport.mp3.
//   npm install --no-save spessasynth_core@4
//   node originals/score.mjs GeneralUser-GS.sf2 [piece ...]
// Needs ffmpeg. Each file is one loop with 480 ms of the same loop on each side,
// so the repeat has no gap. Lengths are listed in src/ui/audio.ts.
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SoundBankLoader, SpessaSynthProcessor } from "spessasynth_core";

const RATE = 44100,
  GUARD = 0.48;
const steps = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const pitch = (name) => {
  const [, letter, sign, octave] = name.match(/^([A-G])([#b]?)(\d)$/);
  return (
    12 * (Number(octave) + 1) +
    steps[letter] +
    (sign === "#" ? 1 : sign === "b" ? -1 : 0)
  );
};
const shapes = {
  "": [0, 4, 7],
  m: [0, 3, 7],
  7: [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  M7: [0, 4, 7, 11],
  sus: [0, 5, 7],
  dim: [0, 3, 6],
  5: [0, 7, 12],
};
// "Dm7" near a centre note, as [bass, ...voices].
function chord(name, centre = 60) {
  const [, root, kind] = name.match(/^([A-G][#b]?)(.*)$/);
  const base = pitch(root + "4") % 12;
  const notes = shapes[kind].map((n) => {
    let p = base + n;
    while (p < centre - 5) p += 12;
    while (p > centre + 7) p -= 12;
    return p;
  });
  return [base + 36, ...notes.sort((a, b) => a - b)];
}
const bars = (text) => text.trim().split(/[\s|]+/);
// "E5:1 -:.5 G5" — name:beats, and the last length carries on.
function tune(text, at = 0, velocity = 84) {
  let length = 1;
  return text
    .trim()
    .split(/[\s|]+/)
    .flatMap((token) => {
      const [name, beats] = token.split(":");
      if (beats) length = Number(beats);
      const note = [
        at,
        length * 0.95,
        name === "-" ? 0 : pitch(name),
        velocity,
      ];
      at += length;
      return name === "-" ? [] : [note];
    });
}
// Calls make(chord notes, first beat of the bar, bar number) for each bar.
const comp = (names, meter, centre, make) =>
  bars(names).flatMap((name, i) => make(chord(name, centre), i * meter, i));
const shift = (notes, beats, semitones = 0) =>
  notes.map(([t, d, p, v]) => [t + beats, d, p + semitones, v]);
const block = (voices, at, length, velocity) =>
  voices.map((p) => [at, length, p, velocity]);
const hits = (count, meter, pattern) =>
  Array.from({ length: count }, (_, i) =>
    pattern.map(([t, p, v]) => [i * meter + t, 0.2, p, v]),
  ).flat();

const pieces = {
  // The clubroom: small, tidy and slightly ridiculous.
  club() {
    const a = "F Dm Gm C | F Dm Bb C | Bb Bdim F D7 | Gm C F C";
    const b = "Bb C Am Dm | Gm C7 F C7";
    const song = a + " | " + b;
    const first = `-:.5 C5 F5 A5 G5:1 F5 | D5:.5 E5 F5:1 -:.5 D5 A4:1 | Bb4:.5 D5 G5 Bb5 A5:1 G5 | E5:.5 F5 G5:1 C5 -
      | -:.5 C5 F5 A5 C6:1 A5 | F5:.5 E5 D5:1 -:.5 F5 A5:1 | Bb5:.5 A5 G5 F5 D5:1 F5 | E5:.5 D5 E5 G5 C5:1 -
      | D5:.5 F5 Bb5:1 -:.5 Bb5 A5 G5 | Ab5:.5 F5 D5:1 -:.5 D5 F5:1 | A5:.5 G5 F5 C5 F5:1 A5 | F#5:.5 A5 C6:1 A5 -
      | Bb5:.5 A5 G5 D5 G5:1 Bb5 | G5:.5 F5 E5 D5 E5:1 G5 | F5:1 A5:.5 C6 F5:1 - | -:4`;
    const second = `D5:.5 F5 Bb5:1 A5:.5 F5 D5:1 | E5:.5 G5 C6:1 Bb5:.5 G5 E5:1 | C5:.5 E5 A5:1 G5:.5 E5 C5:1 | F5:.5 A5 D6:1 A5 F5
      | G5:.5 Bb5 A5 G5 D5:1 G5 | E5:.5 G5 Bb5 G5 E5:1 C5 | F5:1 -:.5 C5 F5:1 - | -:4`;
    return {
      bpm: 116,
      beats: 96,
      swing: 0.09,
      parts: [
        [71, 96, 54, tune(first, 0, 76)],
        [73, 80, 74, tune(second, 64, 76)],
        [
          9,
          52,
          80,
          [...tune("C7:.5 A6 F6:1", 60, 60), ...tune("G6:.5 E6 C6:1", 92, 60)],
        ],
        [
          12,
          84,
          44,
          comp(song, 4, 62, (c, t) =>
            [1, 2.5, 3].flatMap((x) => block(c.slice(1), t + x, 0.4, 58)),
          ),
        ],
        [
          45,
          104,
          64,
          comp(song, 4, 60, ([b, ...v], t) => [
            [t, 0.8, b, 88],
            [t + 2, 0.8, v[2] - 24, 76],
          ]),
        ],
      ],
      drums: [
        40,
        66,
        hits(24, 4, [
          [0, 36, 60],
          [1, 38, 46],
          [2, 36, 46],
          [3, 38, 50],
          [1.5, 42, 36],
          [3.5, 42, 40],
        ]),
      ],
    };
  },
  // Evenings in the dorm.
  evening() {
    const song =
      "FM7 Em7 Dm7 G7 | CM7 Am7 Dm7 G7 | FM7 Em7 Am7 D7 | Dm7 G7 CM7 C7";
    return {
      bpm: 76,
      beats: 64,
      swing: 0.06,
      parts: [
        [
          4,
          92,
          58,
          comp(song, 4, 62, (c, t, i) => [
            ...block(c.slice(1), t, 2.3, 56),
            ...block(c.slice(1), t + 2.5, 1.3, i % 2 ? 44 : 50),
          ]),
        ],
        [
          32,
          96,
          64,
          comp(song, 4, 60, ([b, ...v], t) => [
            [t, 1.8, b, 78],
            [t + 2.5, 0.9, b + 7, 62],
            [t + 3.5, 0.5, b, 54],
          ]),
        ],
        [
          11,
          84,
          78,
          tune(
            `-:1 A5:.5 C6 B5:1 A5 | G5:2 -:.5 E5 G5:1 | F5:1.5 E5:.5 D5:1 A5 | G5:3 -:1
          | -:1 E5:.5 G5 B5:1 G5 | A5:2.5 G5:.5 E5:1 | F5:1.5 A5:.5 C6:1 A5 | B5:3 -:1
          | C6:1.5 B5:.5 A5:1 E5 | G5:2 -:.5 B5 G5:1 | A5:1.5 G5:.5 E5:1 C5 | F#5:2 A5:1 -
          | F5:1 A5:.5 C6 A5:1 F5 | D5:1 F5 B4 D5 | C5:3 -:1 | -:4`,
            0,
            60,
          ),
        ],
        [
          89,
          40,
          64,
          comp(song, 4, 57, (c, t) => block(c.slice(1, 4), t, 3.9, 44)),
        ],
      ],
      drums: [
        40,
        48,
        hits(16, 4, [
          [0, 36, 54],
          [1, 38, 34],
          [2.5, 36, 40],
          [3, 38, 38],
          [0, 42, 26],
          [2, 42, 26],
        ]),
      ],
    };
  },
  // Lanterns and drums.
  festival() {
    const low =
      "D5 D5 G5 D5 | D5 A5 G5 D5 | B5 A5 G5 A5 | G5 A5 D5 D5 | D5 D5 G5 D5 | G5 A5 D5 D5";
    const a = `D5:.5 E5 G5:1 A5:.5 G5 E5:1 | D5:.5 E5 G5 A5 B5:1 A5 | G5:.5 A5 B5 D6 B5:1 G5 | A5:.5 G5 E5 G5 D5:1 -
      | D5:.5 E5 G5:1 A5:.5 B5 D6:1 | E6:.5 D6 B5 A5 B5:1 A5 | G5:.5 B5 A5 G5 E5:1 G5 | A5:.5 G5 E5 D5 D5:1 -`;
    const b = `B5:2 A5:.5 B5 D6:1 | E6:1.5 D6:.5 B5:2 | A5:1.5 B5:.5 A5:1 G5 | E5:3 -:1
      | G5:2 A5:.5 G5 E5:1 | D5:1.5 E5:.5 G5:2 | A5:1.5 B5:.5 A5:.5 G5 E5:1 | D5:3 -:1`;
    return {
      bpm: 126,
      beats: 96,
      parts: [
        [106, 100, 50, [...tune(a, 0, 88), ...tune(a, 64, 88)]],
        [77, 82, 72, [...tune(b, 32, 80), ...tune(b, 64, 58)]],
        [
          107,
          88,
          84,
          comp(low, 4, 62, (c, t) =>
            [0, 1, 2, 3].flatMap((x) => [
              [t + x, 0.5, c[1], 62],
              [t + x + 0.5, 0.5, c[2 + (x % 2)], 54],
            ]),
          ),
        ],
        [
          43,
          74,
          64,
          comp(low, 4, 60, ([b], t) => [
            [t, 1.6, b, 70],
            [t + 2, 1.6, b, 60],
          ]),
        ],
        [
          116,
          104,
          64,
          hits(24, 4, [
            [0, 45, 92],
            [1.5, 45, 64],
            [2, 45, 80],
            [3, 50, 62],
            [3.5, 50, 56],
          ]),
        ],
      ],
      drums: [
        0,
        58,
        hits(24, 4, [
          [0, 54, 34],
          [1, 54, 46],
          [2, 54, 34],
          [3, 54, 46],
          [3.5, 76, 44],
        ]),
      ],
    };
  },
  // Two people being polite at each other.
  rivalry() {
    const song =
      "Am Am Dm E | Am F Bdim E | Am G F E | Dm Am Bdim E | F G Am Am | Dm E Am E";
    return {
      bpm: 132,
      beats: 96,
      parts: [
        [
          45,
          108,
          50,
          comp(song, 4, 57, ([b, ...v], t) => [
            [t, 0.4, b + 12, 92],
            ...block(v, t + 1, 0.3, 66),
            [t + 2, 0.4, b + 7, 82],
            ...block(v, t + 3, 0.3, 66),
            ...block(v, t + 3.5, 0.3, 52),
          ]),
        ],
        [
          70,
          96,
          74,
          tune(
            `A3:.5 - A3 C4 E4:1 D#4 | E4:.5 - C4 A3 E3:1 - | F3:.5 - A3 D4 F4:1 D4 | E4:.5 D4 B3 G#3 E3:1 -
          | A3:.5 - A3 C4 E4:1 A4 | G4:.5 F4 C4:1 A3 - | B3:.5 D4 F4 D4 B3:1 F3 | E3:.5 G#3 B3 D4 E4:1 -`,
            0,
            86,
          ),
        ],
        [
          71,
          90,
          44,
          tune(
            `A5:.5 - E5 A5 C6:1 A5 | B5:.5 G5 D5:1 G5 - | A5:.5 F5 C5:1 F5 A5 | G#5:.5 B5 E5:1 G#5 -
          | F5:.5 A5 D6:1 A5 F5 | E5:.5 A5 C6:1 A5 E5 | D5:.5 F5 B5 F5 D5:1 B4 | E5:.5 G#5 B5 D6 E6:1 -`,
            32,
            74,
          ),
        ],
        [
          48,
          66,
          64,
          comp("F G Am Am Dm E Am E", 4, 64, (c, t) =>
            [0, 0.5, 1, 1.5, 2, 2.5, 3].flatMap((x) =>
              block(c.slice(1), t + 64 + x, 0.3, 58 + 4 * x),
            ),
          ),
        ],
        [
          71,
          80,
          54,
          tune(
            `C6:1.5 A5:.5 F5:1 A5 | B5:1.5 G5:.5 D5:1 G5 | A5:.5 E5 A5 B5 C6:1 E6 | C6:.5 B5 A5:1 E5 -
          | F5:.5 A5 D6:1 F6 D6 | E6:.5 D6 B5 G#5 E5:1 B5 | A5:1 -:.5 E5 A5:1 - | -:4`,
            64,
            72,
          ),
        ],
        [
          47,
          84,
          64,
          hits(6, 16, [
            [0, 45, 70],
            [12, 40, 62],
            [14, 40, 70],
          ]),
        ],
      ],
      drums: [
        40,
        46,
        hits(24, 4, [
          [0, 42, 34],
          [1, 42, 48],
          [2, 42, 34],
          [3, 42, 48],
          [3.5, 42, 40],
        ]),
      ],
    };
  },
  // When somebody says the thing.
  tender() {
    const song = "D A Bm G | D F#m G A | Bm F#m G D | Em7 A D A";
    return {
      bpm: 72,
      beats: 64,
      reverb: 70,
      parts: [
        [
          0,
          92,
          64,
          comp(song, 4, 57, ([b, ...v], t) => [
            [t, 3.8, b, 58],
            ...[v[0], v[1], v[2], v[1] + 12, v[2], v[1], v[0]].map((p, i) => [
              t + 0.5 + i * 0.5,
              1,
              p,
              42 + (i === 3 ? 6 : 0),
            ]),
          ]),
        ],
        [
          0,
          104,
          68,
          tune(
            `F#5:2 E5:1 D5 | E5:2 C#5:1 A4 | D5:1.5 C#5:.5 B4:1 F#5 | G5:3 F#5:.5 E5
          | F#5:2 A5:1 F#5 | E5:1.5 C#5:.5 A4:2 | B4:1 D5 G5 B5 | A5:3 -:1
          | B5:2 A5:1 F#5 | A5:1.5 F#5:.5 C#5:2 | B4:1 D5 G5 F#5 | F#5:2 D5
          | E5:1 G5 B5 A5 | G5:1 E5 C#5 E5 | D5:3 -:1 | -:4`,
            0,
            74,
          ),
        ],
        [
          48,
          62,
          64,
          comp(song, 4, 62, (c, t) => block(c.slice(1), t, 3.95, 46)),
        ],
        [
          42,
          70,
          48,
          tune(
            "B3:2 A3 | C#4:2 A3 | B3 G3 | F#3 A3 | G3 B3 | A3 C#4 | D4:4 | A3",
            32,
            56,
          ),
        ],
      ],
    };
  },
  // Dave, alone with what he did.
  blue() {
    const song = "Bm G D A | Bm G Em F#sus | G A F#m Bm | Em G F#sus F#";
    return {
      bpm: 66,
      beats: 64,
      reverb: 80,
      parts: [
        [
          0,
          92,
          60,
          comp(song, 4, 57, ([b, ...v], t) => [
            [t, 3.8, b, 52],
            [t + 1, 1.8, v[0], 38],
            [t + 1.5, 1.5, v[1], 36],
            [t + 2, 1.8, v[2], 40],
            [t + 3, 1, v[1], 34],
          ]),
        ],
        [
          0,
          102,
          70,
          tune(
            `-:1 F#5 D5 B4 | D5:3 -:1 | -:1 A5 F#5 D5 | E5:3 -:1
          | -:1 F#5 B5 A5 | G5:2 D5 | E5:1 G5 F#5 E5 | F#5:3 -:1
          | B5:2 A5:1 G5 | A5:2 E5 | F#5:1 A5 C#5 E5 | D5:3 -:1
          | G5:1 F#5 E5 B4 | D5:2 B4 | C#5:1 B4 C#5 F#4 | F#4:3 -:1`,
            0,
            62,
          ),
        ],
        [
          42,
          74,
          50,
          tune("D4:4 | E4 | C#4 | B3 | G3:2 B3 | D4:4 | B3 | A#3", 32, 54),
        ],
        [
          48,
          44,
          64,
          comp(song, 4, 60, (c, t) =>
            t < 16 ? [] : block(c.slice(1), t, 3.95, 38),
          ),
        ],
      ],
    };
  },
  // The final.
  stage() {
    const song =
      "Bb F Gm Eb | Bb Eb Cm F | Gm Dm Eb Bb | Cm Bb F F | Bb F Gm Eb | Bb F Bb F";
    const theme = `F5:1.5 D5:.5 Bb4:1 F5 | A5:1.5 G5:.5 F5:2 | Bb5:1.5 A5:.5 G5:1 D5 | G5:2 Eb5:1 G5
      | F5:1.5 D5:.5 Bb4:1 D5 | Eb5:1 G5 Bb5 G5 | Eb5:1 C5 Eb5 G5 | F5:3 -:1`;
    return {
      bpm: 108,
      beats: 96,
      reverb: 60,
      parts: [
        [61, 84, 58, tune(theme, 0, 82)],
        [
          48,
          92,
          70,
          tune(
            `Bb5:2 A5:1 G5 | A5:2 F5:1 D5 | G5:1.5 F5:.5 Eb5:1 G5 | F5:2 D5 | Eb5:1 G5 C6 Eb6 | D6:2 Bb5 | C6:1 A5 G5 A5 | C6:3 -:1`,
            32,
            78,
          ),
        ],
        [
          61,
          90,
          58,
          tune(
            `F5:1.5 D5:.5 Bb4:1 F5 | A5:1.5 G5:.5 F5:2 | Bb5:1.5 A5:.5 G5:1 D5 | G5:2 Eb5:1 G5 | F5:1 Bb5 D6 Bb5 | C6:2 A5:1 F5 | Bb5:3 -:1 | -:4`,
            64,
            88,
          ),
        ],
        [
          48,
          74,
          64,
          comp(song, 4, 62, (c, t) => block(c.slice(1), t, 3.9, 62)),
        ],
        [
          46,
          80,
          84,
          comp(song, 4, 64, (c, t) =>
            Array.from({ length: 8 }, (_, i) => [
              t + i / 2,
              0.8,
              c[1 + (i % 3)] + (i % 6 > 2 ? 12 : 0),
              54,
            ]),
          ),
        ],
        [
          43,
          88,
          64,
          comp(song, 4, 60, ([b], t) => [
            [t, 1.8, b, 78],
            [t + 2, 1.8, b, 68],
          ]),
        ],
        [
          47,
          90,
          64,
          hits(6, 16, [
            [0, 46, 80],
            [8, 46, 60],
            [14, 41, 64],
            [14.5, 41, 68],
            [15, 41, 76],
            [15.5, 41, 82],
          ]),
        ],
      ],
      drums: [
        48,
        56,
        [
          [0, 1, 49, 60],
          [32, 1, 49, 52],
          [64, 1, 49, 64],
        ].concat(
          hits(24, 4, [
            [0, 36, 56],
            [1, 38, 34],
            [2, 36, 46],
            [3, 38, 38],
            [3.5, 38, 30],
          ]),
        ),
      ],
    };
  },
  // Will's idea of a beach.
  beach() {
    const song = "G G C G | G Em Am D | G G C G | C D G G | C G Am D | C D G D";
    return {
      bpm: 122,
      beats: 96,
      parts: [
        [
          105,
          90,
          48,
          comp(song, 4, 64, (c, t) =>
            [1, 2, 3, 1, 2, 3, 1, 3].map((n, i) => [
              t + i / 2,
              0.5,
              c[n] + (n === 1 && i ? 12 : 0),
              i % 3 ? 60 : 76,
            ]),
          ),
        ],
        [
          22,
          78,
          70,
          tune(
            `B5:1.5 A5:.5 G5:1 D5 | G5:1 B5 A5 G5 | E5:1 G5 C6 B5:.5 A5 | G5:3 -:1
          | B5:1.5 A5:.5 G5:1 B5 | G5:1 E5 G5 B5 | A5:1 C6 B5 A5 | A5:1 F#5 D5 - `,
            0,
            72,
          ),
        ],
        [
          78,
          74,
          60,
          tune(
            `D6:1.5 B5:.5 G5:1 B5 | D6:1 B5 A5 G5 | E5:1 G5 C6 E6 | D6:3 -:1
          | E6:1 D6 C6 G5 | F#5:1 A5 D6 C6 | B5:1 G5 A5 B5 | G5:2 -`,
            32,
            66,
          ),
        ],
        [
          22,
          78,
          70,
          tune(
            `E5:1 G5 C6:2 | B5:1 G5 D5:2 | C6:1 B5 A5 E5 | F#5:1 A5 D6 -
          | E6:1 D6 C6 E5 | D5:1 F#5 A5 C6 | B5:1 A5 G5:1 - | -:4`,
            64,
            74,
          ),
        ],
        [
          24,
          80,
          86,
          comp(song, 4, 60, (c, t) =>
            [1, 1.5, 3, 3.5].flatMap((x) =>
              block(c.slice(1), t + x, 0.35, x % 1 ? 48 : 62),
            ),
          ),
        ],
        [
          32,
          100,
          64,
          comp(song, 4, 60, ([b], t) => [
            [t, 0.9, b, 84],
            [t + 2, 0.9, b + 7 > 48 ? b - 5 : b + 7, 76],
          ]),
        ],
      ],
      drums: [
        40,
        54,
        hits(24, 4, [
          [0, 36, 58],
          [1, 39, 38],
          [2, 36, 52],
          [3, 39, 42],
          [0.5, 70, 32],
          [1.5, 70, 32],
          [2.5, 70, 32],
          [3.5, 70, 32],
        ]),
      ],
    };
  },
};

const [bankPath, ...wanted] = process.argv.slice(2);
const bank = readFileSync(bankPath);
for (const [name, write] of Object.entries(pieces)) {
  if (wanted.length && !wanted.includes(name)) continue;
  const { bpm, beats, parts, drums, swing = 0, reverb = 40 } = write();
  const beat = 60 / bpm,
    loop = beats * beat;
  const synth = new SpessaSynthProcessor(RATE, { eventsEnabled: false });
  synth.soundBankManager.addSoundBank(
    SoundBankLoader.fromArrayBuffer(
      bank.buffer.slice(bank.byteOffset, bank.byteOffset + bank.byteLength),
    ),
    "main",
  );
  await synth.processorInitialized;
  const events = [];
  const channels = parts.map((_, i) => (i < 9 ? i : i + 1));
  const all = [
    ...parts.map(([program, volume, pan, notes], i) => [
      channels[i],
      program,
      volume,
      pan,
      notes,
    ]),
    ...(drums ? [[9, drums[0], drums[1], 64, drums[2]]] : []),
  ];
  for (const [channel, program, volume, pan, notes] of all) {
    synth.programChange(channel, program);
    synth.controllerChange(channel, 7, volume);
    synth.controllerChange(channel, 10, pan);
    synth.controllerChange(channel, 91, channel === 9 ? 20 : reverb);
    for (const [t, d, p, v] of notes) {
      if (t >= beats) throw Error(name + ": note after the end");
      const late = Math.abs((t % 1) - 0.5) < 0.01 ? swing : 0;
      // Three passes. The middle one is kept, with every tail in place.
      for (const pass of [0, 1, 2]) {
        const at = pass * loop + (t + late) * beat;
        events.push([at, 1, channel, p, v], [at + d * beat, 0, channel, p, 0]);
      }
    }
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const total = Math.ceil((2 * loop + GUARD) * RATE);
  const left = new Float32Array(total),
    right = new Float32Array(total);
  let next = 0;
  for (let i = 0; i < total; i += 64) {
    while (next < events.length && events[next][0] * RATE <= i) {
      const [, on, channel, p, v] = events[next++];
      if (on) synth.noteOn(channel, p, v);
      else synth.noteOff(channel, p);
    }
    synth.process(left, right, i, Math.min(64, total - i));
  }
  const from = Math.round((loop - GUARD) * RATE);
  const pcm = new Float32Array((total - from) * 2);
  for (let i = from; i < total; i++) {
    pcm[(i - from) * 2] = left[i];
    pcm[(i - from) * 2 + 1] = right[i];
  }
  const raw = join(tmpdir(), "score-" + name + ".f32");
  writeFileSync(raw, new Uint8Array(pcm.buffer));
  const input = [
    "-hide_banner",
    "-f",
    "f32le",
    "-ar",
    RATE,
    "-ac",
    "2",
    "-i",
    raw,
  ].map(String);
  const measured = execFileSync(
    "sh",
    [
      "-c",
      'ffmpeg "$@" 2>&1',
      "sh",
      ...input,
      "-af",
      "ebur128",
      "-f",
      "null",
      "-",
    ],
    { encoding: "utf8" },
  );
  const loudness = Number(
    [...measured.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1],
  );
  // One fixed gain, so the join stays exact.
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    ...input,
    "-af",
    `volume=${-28.4 - loudness}dB`,
    "-codec:a",
    "libmp3lame",
    "-b:a",
    "128k",
    "-map_metadata",
    "-1",
    join("public/assets", name + ".mp3"),
  ]);
  rmSync(raw);
  console.log(name, loop.toFixed(4), "s, source", loudness, "LUFS");
}
