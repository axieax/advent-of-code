import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

function solve(_input: string): number | string | bigint {
  const rows = _input.trim().split(/\r?\n/);

  const lightMap = new Map<number, Set<number>>();
  for (const row of rows) {
    const match = /^(\d+)-(.+)$/.exec(row)!;
    const [, lhs, rhs] = match;
    const light = Number(lhs);
    const links = new Set(rhs.split(",").map(Number));

    const lightSet = lightMap.get(light) ?? new Set();
    lightMap.set(light, lightSet);

    for (const link of links) {
      lightSet.add(link);

      const prev = lightMap.get(link) ?? new Set();
      prev.add(light);
      lightMap.set(link, prev);
    }
  }

  const corners = lightMap
    .entries()
    .filter((x) => x[1].size === 2)
    .map((x) => x[0]);

  const highest = bfsFurthest(lightMap, new Set(corners));

  return highest;
}

const bfsFurthest = (
  lightMap: Map<number, Set<number>>,
  corners: Set<number>
): number => {
  const visited = new Set();
  const queue = Array.from(corners);
  let last = -1;

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    visited.add(curr);

    const links = lightMap.get(curr)!;
    for (const link of links) {
      if (!visited.has(link)) {
        visited.add(link);
        queue.push(link);
      }
    }

    last = curr;
  }

  return last;
};

console.log(solve(input));
