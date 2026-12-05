import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

const existsTree = (
  matrix: Array<Array<boolean>>,
  i: number,
  j: number,
  offset: number
): boolean =>
  matrix[i][j] &&
  matrix[i][j + offset] &&
  matrix[i + offset][j] &&
  matrix[i + offset][j + offset];

function solve(_input: string): number | string | bigint {
  const rows = _input.trim().split(/\r?\n/);
  const DIM = rows.length;
  const MATRIX = rows.map((row) => [...row].map((x) => x === "#"));

  let count = 0;
  for (let i = 0; i < DIM; i++) {
    for (let j = 0; j < DIM; j++) {
      const maxSize = Math.min(Math.min(DIM - i, DIM - j), DIM);

      for (let s = 1; s < maxSize; s++) {
        if (existsTree(MATRIX, i, j, s)) {
          count++;
        }
      }
    }
  }

  return count;
}

console.log(solve(input));
