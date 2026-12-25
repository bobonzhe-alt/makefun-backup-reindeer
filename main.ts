import { mkdirSync, writeFileSync } from "node:fs";

// Santa's backup reindeer: mundane name, practical gear, dry voice.
const line =
  "Santa's backup reindeer is Kevin: no glowing nose, just excellent brakes, a union card, and a thermos he refuses to share.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
