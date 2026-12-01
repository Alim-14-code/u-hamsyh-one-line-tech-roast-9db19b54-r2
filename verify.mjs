import { readFileSync } from "node:fs";

const text = readFileSync("entry.txt", "utf8").trim();
const len = [...text].length;

if (len < 1 || len > 160) {
  console.error(`FAIL: entry is ${len} chars, gate is 1-160`);
  process.exit(1);
}
if (!text.trim()) {
  console.error("FAIL: entry is only whitespace");
  process.exit(1);
}
console.log(`OK: ${len} chars: ${text}`);
