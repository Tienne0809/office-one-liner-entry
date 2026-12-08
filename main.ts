// The Office One-Liner Open — u-anhtan7d123-the-office-one-liner-open-0f603e8f
// program/v1 entrypoint (node22). Writes exactly one joke, one line, to
// /output/entry.txt. No input, no network, no randomness: fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My manager calls every deadline 'aggressive', as if the deadline has anger issues.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to /output/entry.txt`);
