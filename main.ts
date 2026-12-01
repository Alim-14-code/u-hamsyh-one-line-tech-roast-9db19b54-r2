import { mkdirSync, writeFileSync } from "node:fs";

// One-line tech roast: autocorrect turns a deploy into a disaster,
// and production just goes along with it. Gate is 1-160 chars.
const ENTRY =
  "My phone autocorrected 'deploy' to 'destroy' and production agreed.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, gate is 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
