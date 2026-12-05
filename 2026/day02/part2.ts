import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

const COLORS: string = "roygbv";
const L = COLORS.length;
const OFFSETS = new Map<string, number>();
for (let i = 0; i < L; i++) {
  OFFSETS.set(COLORS[i], i);
}

function solve(_input: string): number | string | bigint {
  const prog = _input.trim();
  const COUNT = new Map<string, number>();
  for (const p of prog) {
    COUNT.set(p, (COUNT.get(p) ?? 0) + 1);
  }

  // greedy
  let currOffset = 0;
  let sum = 0;
  while (COUNT.size > 0) {
    // get furthest from curr (highest L + targetOffset - offset)
    const [t, steps]: [string, number] = [...COUNT.keys()]
      .map((p): [string, number] => [
        p,
        (L + OFFSETS.get(p)! - currOffset) % L || L,
      ])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 1)[0];

    const count = COUNT.get(t)!;
    currOffset = (currOffset + steps) % L;
    sum += steps + (count - 1) * L; // more than 1 -> loop
    COUNT.delete(t);
  }

  return sum;
}

console.log(solve(input));
