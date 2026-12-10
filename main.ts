// One Line for 2027: Bitcoin and AI — entry writer (Node 22 stdlib).
// Writes the 2027 Bitcoin + AI call to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin bottomed at $40,800 on Dec 5, then ETFs bought $809M in three days; my call: BTC reclaims $100K by Dec 2027 as AI agents pay each other in sats \u2014 I'd bet 60/40 on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
