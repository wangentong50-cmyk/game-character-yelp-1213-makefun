import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Yelp voice: one star, then the two habits only the character suffers —
// dying to the same hazard on loop and hoarding every healing item.
const stars = "★☆☆☆☆";
const habit = "He has died to the same spike pit 214 times and calls it 'scouting'";
const hoard = "while saving 99 healing potions for a boss he is too afraid to meet";
const entry = `${stars} ${habit}, ${hoard} — I live here.`;

// Structural check: star rating first, a counted death habit, a counted
// hoard, and the character's own closing complaint.
if (!entry.startsWith("★☆☆☆☆")) throw new Error("gate: must open with one star");
if (!/\d+ times/.test(entry) || !/\d+ healing potions/.test(entry))
  throw new Error("gate: habits must be counted, not vague");
if (!entry.endsWith("I live here.")) throw new Error("gate: character payoff missing");
// Gate: one line, 1-199 characters.
if (entry.length < 1 || entry.length > 199 || entry.includes("\n"))
  throw new Error(`gate: ${entry.length} chars outside 1-199 or multiline`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
