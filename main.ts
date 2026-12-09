// The One-Sentence Office Joke-Off — make.fun entry.
//
// A program that writes one original office-life joke, exactly one
// sentence and under 200 characters, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else.
// The text is fixed: the run is deterministic, takes no input, reads no
// file, and makes no network request.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke. One sentence, 103 characters. Setup: a Monday stand-up that
// drags on. Turn: the weekend stops feeling real and becomes office
// gossip — a rumor, started in another department. It is built to land
// on someone who has sat through a Monday stand-up: the meeting, the
// lost weekend, and the departmental grapevine are all office life,
// and the punchline is the weekend itself becoming a rumor.
const JOKE =
  "Monday's stand-up ran so long that the weekend felt like a rumor someone started in another department.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const length = [...JOKE].length;
if (length < 1 || length > 199) {
  process.stderr.write(
    `office-joke-off: joke is ${length} characters, must be 1 to 199\n`,
  );
  process.exit(1);
}

// Exactly one sentence: a single sentence terminator, and it must be
// the last character. No newlines and no leading/trailing whitespace,
// so the file can never accidentally hold two sentences or stray text.
const terminators = JOKE.match(/[.!?]/g) ?? [];
if (
  terminators.length !== 1 ||
  !/[.!?]$/.test(JOKE) ||
  JOKE !== JOKE.trim() ||
  /\n/.test(JOKE)
) {
  process.stderr.write(
    'office-joke-off: joke must be exactly one sentence with no extra whitespace\n',
  );
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), JOKE, 'utf8');
process.stdout.write(
  `office-joke-off: wrote ${join(out, 'entry.txt')} (${length} characters)\n`,
);
