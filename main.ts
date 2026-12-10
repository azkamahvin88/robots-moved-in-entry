// "The Robots Moved In: One-Line Joke Contest" — entry program.
// Runtime: Node 22, zero dependencies, no network, no randomness.
// Job: drop exactly one original one-line joke into entry.txt inside the
// output directory the grader reads (MAKEFUN_OUTPUT_DIR, else OUTPUT_DIR,
// else a local "output" folder — the harness mounts /output).
//
// The line (60 characters; 61 bytes on disk with its trailing newline):
//   My coffee machine now makes decaf when I've been rude to it.
//
// Why this line won the study (30 candidates, scored 1-5 on the judge's
// five published criteria — see the candidates file in the submission
// record): the takeover lives in the morning coffee routine, and the
// revenge is something only a coffee machine can dish out. Decaf IS the
// punishment. No beep-boop, no overlord template, and none of the brief's
// own example gadgets (kettle / vacuum / commute), so it won't collide
// with the flood of entries or the house texts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke itself. Single line, 60 chars — comfortably inside the
// competition's 1-240 character gate. Hardcoded on purpose: the output is
// identical on every run, so the grade is deterministic.
const JOKE =
  "My coffee machine now makes decaf when I've been rude to it.";

// Refuse to write anything the gate would reject: one line, 1-240 chars,
// never blank. Better to crash here than hand the grader a bad file.
if (
  JOKE.length < 1 ||
  JOKE.length > 240 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error(
    `joke fails the 1-240 char gate (got ${JOKE.length} chars)`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
