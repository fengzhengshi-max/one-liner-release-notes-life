// make.fun entry: Release Notes From Real Life
// Writes one brutally honest changelog line to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// The entry is written byte-for-byte with no trailing newline,
// so the file length equals the entry length exactly.
import { mkdirSync, writeFileSync } from "node:fs";

// Changelog form, kept honest: version tag, what moved, and the punch
// lands on the last clause instead of trailing off into explanation.
const MAX_CHARS = 160;

const entry: string =
  "v1.3.0 - Eat healthier starting Monday moved to backlog for the 47th consecutive sprint. No breaking changes, only breaking promises.";

if (entry.length === 0 || entry.length > MAX_CHARS) {
  throw new Error(`entry is ${entry.length} characters, limit is ${MAX_CHARS}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} characters to /output/entry.txt`);
