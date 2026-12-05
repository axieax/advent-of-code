import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

function* permutationsWithRepetition<T>(
  items: readonly T[],
  k: number
): Generator<T[], void, unknown> {
  if (k < 0) return;
  if (k === 0) {
    yield [];
    return;
  }
  if (items.length === 0) return;

  const current: T[] = new Array(k);

  function* backtrack(depth: number): Generator<T[], void, unknown> {
    if (depth === k) {
      yield [...current];
      return;
    }

    for (let i = 0; i < items.length; i++) {
      current[depth] = items[i]!;
      yield* backtrack(depth + 1);
    }
  }

  yield* backtrack(0);
}

function solve(_input: string): number | string | bigint {
  const buttons = _input.trim().split(" ");

  const nums = new Set<number>();
  for (let i = 1; i <= 3; i++) {
    for (const p of permutationsWithRepetition(buttons, i)) {
      const ans = calc(p);
      // console.log(p, ans);
      nums.add(ans);
    }
  }

  // console.log(Array.from(nums).sort((a, b) => a - b));
  return Array.from(nums).reduce((acc, val) => acc + val, 0);
}

function calc(buttons: Array<string>) {
  let match: RegExpExecArray | null;
  let ans = 0;
  for (const button of buttons) {
    if ((match = /\[(\d+)\]/.exec(button))) {
      const [, digit] = match;
      ans = ans * 10 + Number(digit);
    } else if ((match = /\[\*(\d+)\]/.exec(button))) {
      const [, digit] = match;
      ans = ans * Number(digit);
    } else if ((match = /\[\/(\d+)\]/.exec(button))) {
      const [, digit] = match;
      ans = Math.trunc(ans / Number(digit));
    } else if ((match = /\[(\d+)->(\d)\]/.exec(button))) {
      const [, a, b] = match;
      const n = ans.toString().replaceAll(a, b);
      ans = Number(n);
    } else if (button === "[oct]") {
      ans = Number(ans.toString(8));
    } else if (button === "[bksp]") {
      ans = (ans - (ans % 10)) / 10;
    }
  }
  return ans;
}

console.log(solve(input));
