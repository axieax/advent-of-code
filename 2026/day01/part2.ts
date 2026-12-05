import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

function solve(_input: string): number | string | bigint {
  const nums = input.trim().split(/\r?\n/).filter(Boolean).map(Number);

  const m = new Map();
  for (const x of nums) {
    m.set(x, (m.get(x) || 0) + 1);
  }
  const keys = [...m.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((acc, val) => acc * val[0], 1);

  return keys;
}

console.log(solve(input));
