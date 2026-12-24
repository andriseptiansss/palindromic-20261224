// Longest palindromic substring length, one answer per input line.
//
// Manacher's algorithm over the raw bytes of each line: linear time even on
// a 5,000-character line of one repeated character, where expanding around
// every centre is quadratic and checking substrings is cubic. Characters
// are compared exactly as written - case, spaces and punctuation all count,
// nothing is trimmed or folded - because the input is printable ASCII, one
// byte per character.
//
// The grader mounts one case at /input/<id>.in and reads /output/<id>.out;
// grade-local on the process driver hands those directories over as
// MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR instead, so both are honoured.
// With neither present (a plain local run) it falls back to stdin/stdout,
// which is how the brief originally described the program.

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Radii scratch, reused across lines: a test can hold 20,000 short lines,
// and allocating two fresh arrays for each one is the only real cost left.
let scratch = new Int32Array(1024);

/** Length of the longest palindromic substring of buf[start..end). */
function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  let best = 1;
  if (scratch.length < n) scratch = new Int32Array(n);

  // Odd lengths: d1[i] = radius count, palindrome is [i-d1[i]+1, i+d1[i]).
  const d1 = scratch;
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && buf[start + i - k] === buf[start + i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
    if (best === n) return best;
  }

  // Even lengths: d2[i] = radius, palindrome is [i-d2[i], i+d2[i]).
  // The odd radii are dead by now, so the same scratch serves both passes.
  const d2 = scratch;
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && buf[start + i - k - 1] === buf[start + i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    const len = 2 * d2[i];
    if (len > best) best = len;
    if (best === n) return best;
  }
  return best;
}

const LF = 10; // '\n', the only line separator the spec uses

/** One answer per LF-terminated line; the piece after the final LF is not a line. */
function solve(data: Buffer): string {
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) {
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // A final line without its LF (not in the spec, but harmless to answer).
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }
  return answers.length ? answers.join('\n') + '\n' : '';
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || (existsSync('/input') ? '/input' : '');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

if (inputDir) {
  const files = readdirSync(inputDir).filter((f) => f.endsWith('.in')).sort();
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const data = readFileSync(join(inputDir, file));
    writeFileSync(join(outputDir, file.slice(0, -3) + '.out'), solve(data));
  }
} else {
  const chunks: Buffer[] = [];
  process.stdin.on('data', (c: Buffer) => chunks.push(c));
  process.stdin.on('end', () => {
    process.stdout.write(solve(Buffer.concat(chunks)));
  });
}
