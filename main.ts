// One Line of Earned Pride (program/v1) — entry.
import { mkdir, writeFile } from "node:fs/promises";

// Entry character count: 135.
const entry =
  "He spent three winters carving that chair; when his granddaughter sat in it and it didn't wobble, he just nodded and went back to work.";

// Enforce the competition's length, single-line, and nonblank entry requirements before writing.
if (
  entry.length < 1 ||
  entry.length > 240 ||
  /[\r\n]/.test(entry) ||
  entry.trim().length === 0
) {
  throw new Error("Entry must be 1–240 characters, a single non-whitespace line.");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, "utf8");
