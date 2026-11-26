// Rejected Olympic Sports — entry program.
// Writes one funny single-line sport the Olympics turned down (<=200 chars)
// to /output/entry.txt. The field leans on synchronised queueing, napping
// and IKEA assembly; this one is a broadcast-plausible event with a visual
// twist: umbrella wrestling in a crosswind, where even the crowd gets soaked.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 200;

const EVENT = "Competitive umbrella wrestling in a crosswind";
const RULE = "first to stay dry wins.";
const CROWD = "The crowd is already soaked.";

function composeEvent(): string {
  return `${EVENT}: ${RULE} ${CROWD}`;
}

function checkEvent(text: string): void {
  const line = text.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`event fails the 1-${MAX_CHARS} character gate`);
  }
  if (line.includes("\n")) {
    throw new Error("event must be a single line");
  }
  // A broadcast-plausible event with a rule and a twist in the last words.
  if (!/^Competitive umbrella wrestling/.test(line) || !/already soaked\.$/.test(line)) {
    throw new Error("event must keep its name and its twist");
  }
  // Modal guard: no synchronised queueing, napping or IKEA assembly.
  if (/synchroni[sz]ed|napping|IKEA|queueing/i.test(line)) {
    throw new Error("event must avoid the field's modals");
  }
}

function run(): void {
  const line = composeEvent();
  checkEvent(line);
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(outDir, { recursive: true });
  const target = resolve(outDir, "entry.txt");
  writeFileSync(target, new TextEncoder().encode(line));
  console.log(`wrote ${[...line].length} chars to ${target}`);
}

run();
