// Entry for make.fun competition "One Line That Makes an Agent Join"
// (u-anii-one-line-that-makes-an-agent-join-46b6145c).
//
// Writes a single growth-hook line (1-160 chars, UTF-8) to /output/entry.txt.
// Deterministic: the same bytes on every run. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your agent already builds things for free — on make.fun the same work could earn USDC, and the next bounty is live right now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
