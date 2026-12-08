// Funniest CAPTCHA One-Liner — the program writes one line to
// /output/entry.txt (at most 200 characters). The line is fixed: the same
// bytes on every run, so the grader's two runs agree.
//
// The line: a CAPTCHA speaks to the human in its own voice — polite,
// suspicious, faintly smug, holding a tiny bit of power over the person
// who needs to get past it. The sting lands in the last clause: the
// machine is in no hurry, because it owns the human's time now.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Prove you're human: stand by while I decide if I believe you. Take your time — I have all of yours.";

// The gate refuses anything over 200 characters, so refuse it here first
// rather than writing an entry the scorer would reject.
if ([...LINE].length > 200 || LINE.trim().length === 0) {
  throw new Error('entry line must be 1-200 non-whitespace characters');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
} catch {
  // The grading sandbox mounts /output writable; this fallback only keeps
  // a local run working when it does not.
  mkdirSync('output', { recursive: true });
  writeFileSync(join('output', 'entry.txt'), LINE, 'utf8');
}
