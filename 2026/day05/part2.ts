import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

function solve(_input: string): number | string | bigint {
  const buttons = _input.trim().split(" ");

  // bfs
  const nums = new Set<number>();
  calc(buttons, 0, nums);

  // console.log(Array.from(nums).sort((a, b) => a - b));
  return Array.from(nums).reduce((acc, val) => acc + val, 0);
}

function calc(buttons: Array<string>, ans: number, visited: Set<number>): boolean {
  if (ans >= 10000 || visited.has(ans)) {
    return false;
  }

  visited.add(ans);

  let match: RegExpExecArray | null;
  const possible = new Set<number>();
  for (const button of buttons) {
    let x;
    if ((match = /\[(\d+)\]/.exec(button))) {
      const [, digit] = match;
      x = ans * 10 + Number(digit);
      possible.add(x);
    } else if ((match = /\[\*(\d+)\]/.exec(button))) {
      const [, digit] = match;
      x = ans * Number(digit);
      possible.add(x);
    } else if ((match = /\[\/(\d+)\]/.exec(button))) {
      const [, digit] = match;
      x = Math.trunc(ans / Number(digit));
      possible.add(x);
    } else if ((match = /\[(\d+)->(\d)\]/.exec(button))) {
      const [, a, b] = match;
      const n = ans.toString().replaceAll(a, b);
      x = Number(n);
      possible.add(x);
    } else if (button === "[oct]") {
      x = Number(ans.toString(8));
      possible.add(x);
    } else if (button === "[bksp]") {
      x = (ans - (ans % 10)) / 10;
      possible.add(x);
    }

    for (const p of possible) {
      calc(buttons, p, visited);
    }
  }
  return true;
}

console.log(solve(input));
