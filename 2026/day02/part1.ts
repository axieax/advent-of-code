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

  let sum = 0;
  let currOffset = 0;
  for (const p of prog) {
    const targetOffset = OFFSETS.get(p)!;
    // const steps =
    //   targetOffset <= currOffset
    //     ? L + targetOffset - currOffset
    //     : targetOffset - currOffset;

    // let steps = targetOffset - currOffset; if (steps <= 0) steps += L;

    const steps = (L + targetOffset - currOffset) % L || L;

    currOffset = targetOffset;
    sum += steps;
  }

  return sum;
}

console.log(solve(input));
