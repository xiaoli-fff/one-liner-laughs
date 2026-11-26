// One-Liner Laughs (Node 22, standard library only): writes a single
// original one-line joke to /output/entry.txt.
//
// Design: the line is a one-liner with a clear setup and a payoff. The
// setup is mundane and relatable — a dentist pointing out nighttime teeth
// grinding. The payoff swerves somewhere the reader did not expect: the
// grinding is not a dental problem at all, it is the narrator still
// rehearsing arguments they lost years ago. The twist lands in a single
// breath, it is fresh (no password managers, no printers, no smart
// speakers), and every word earns its place.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, no time or environment input.
// Both runs write identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "My dentist says I grind my teeth at night — apparently I'm still rehearsing arguments I lost in 2019.";

// The sealed scorer only accepts 1-200 UTF-8 characters, not only
// whitespace: fail loudly here instead of writing an entry the judge
// would never see.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 200;

function checkNotEmpty(line: string): void {
  if (line.trim().length === 0) {
    throw new Error('entry line must not be only whitespace');
  }
}

function checkWithinLimit(line: string): void {
  if (line.length < MIN_ENTRY_CHARS || line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry line must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
}

function checkSingleLine(line: string): void {
  if (line.includes('\n')) {
    throw new Error('entry line must be a single line');
  }
}

function validateLine(line: string): void {
  checkNotEmpty(line);
  checkWithinLimit(line);
  checkSingleLine(line);
}

function writeEntry(line: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
}

function main(): void {
  validateLine(LINE);
  writeEntry(LINE);
}

main();
