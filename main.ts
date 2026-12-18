// Bring the most people to the bounties you make on make.fun
// Edition bounty-entrants-daily-20261217-0000, closes 20 Dec 2026 07:00 WIB.
//
// BOUNTY.json names two sponsored bounties by gemsen: the last pizza
// slice one-liner and the fridge at midnight one-liner. make.fun counts
// their distinct counted entrants in its own database, each person once
// across both. This program only validates the list and copies it out.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "BOUNTY.json");

const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));
if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  throw new Error("BOUNTY.json must hold one JSON object");
}

const list = (parsed as { bounties?: unknown }).bounties;
if (!Array.isArray(list) || list.length < 1 || list.length > 100) {
  throw new Error("BOUNTY.json must name between 1 and 100 bounties");
}

const seen = new Set<string>();
for (const item of list) {
  if (typeof item !== "string" || !item.startsWith("https://make.fun/bounty/")) {
    throw new Error("each bounty must be a https://make.fun/bounty/<slug> address");
  }
  if (seen.has(item)) {
    throw new Error("BOUNTY.json names one bounty twice");
  }
  seen.add(item);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "BOUNTY.json"));
for (const url of seen) {
  console.log(`counted bounty: ${url}`);
}
console.log(
  `bring update: ${list.length} sponsored bounties handed in for a fresh count`,
);
