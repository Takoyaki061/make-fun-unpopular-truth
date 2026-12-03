import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one unpopular truth. The line is a fixed literal so every
// run produces byte-identical output: no randomness, no clock, no input.
const LINE =
  "Most people don't want your honesty; they want your agreement in better wording.";

// The grader reads /output/entry.txt; create the directory first so the
// write never fails on a fresh sandbox.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
