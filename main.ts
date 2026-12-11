// The Houseplant's Long Memory — one passive-aggressive note, remembered for years.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "No, please, finish your coffee first — I've waited since August 2019, when you left for Lisbon for three weeks, and my drooping leaves have gotten quite good at waiting for water.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
