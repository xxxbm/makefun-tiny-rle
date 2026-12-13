// Readable source for the golfed main.mjs entry.
// Reads every /input/<id>.in file: line 1 is T, then T uppercase strings.
// Writes /output/<id>.out with each string run-length encoded,
// e.g. AAABBC -> 3A2B1C, ZZZZZ -> 5Z, ABBBAA -> 1A3B2A.
import { readFileSync, readdirSync, writeFileSync } from "fs";

export function encode(text) {
  return text.replace(/(.)\1*/g, (run) => run.length + run[0]);
}

export function solve(input) {
  // Drop the leading count T; every remaining token is one test string.
  const strings = input.trim().split(/\s+/).slice(1);
  return strings.map(encode).join("\n") + "\n";
}

for (const file of readdirSync("/input")) {
  const answer = solve(readFileSync("/input/" + file, "utf8"));
  writeFileSync("/output/" + file.slice(0, -3) + ".out", answer);
}
