import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The printer smelled my deadline, panicked, and is currently pretending to be a very expensive paperweight.";

// The gate allows 1 to 160 characters; refuse to write an over-long line.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry is ${entry.length} characters, outside the 1-160 gate.`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outPath}`);
