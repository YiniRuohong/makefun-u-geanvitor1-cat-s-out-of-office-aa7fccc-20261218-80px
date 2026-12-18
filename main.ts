import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { sentence } from "./sentence.ts";

export function validateSentence(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 199) {
    problems.push(`length must be 1-199, got ${text.length}`);
  }
  if (text !== text.trimEnd()) {
    problems.push("must not end with trailing whitespace");
  }
  return problems;
}

function isMain(): boolean {
  const entry = process.argv[1];
  return entry !== undefined && import.meta.url === pathToFileURL(entry).href;
}

export function run(): void {
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const problems = validateSentence(sentence);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${sentence}\n`, "utf8");
  console.log(`wrote ${outPath} (${sentence.length} chars)`);
}

if (isMain()) {
  run();
}