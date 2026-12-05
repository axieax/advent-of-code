import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

const existsTree = (
  matrix: Array<Array<boolean>>,
  D: number,
  i: number,
  j: number,
  offset: number
): boolean =>
  isValid(i, D) &&
  isValid(j, D) &&
  isValid(j + offset, D) &&
  isValid(i + offset, D) &&
  matrix[i][j] &&
  matrix[i][j + offset] &&
  matrix[i + offset][j] &&
  matrix[i + offset][j + offset];

const isValid = (n: number, D: number): boolean => n >= 0 && n < D;

const existsRotatedTree = (
  matrix: Array<Array<boolean>>,
  D: number,
  i: number,
  j: number,
  offsetA: number,
  offsetB: number
): boolean =>
  isValid(i + offsetA, D) &&
  isValid(j + offsetB, D) &&
  isValid(i + offsetB, D) &&
  isValid(j - offsetA, D) &&
  isValid(i + offsetB + offsetA, D) &&
  isValid(j - offsetA + offsetB, D) &&
  matrix[i][j] &&
  matrix[i + offsetA][j + offsetB] &&
  matrix[i + offsetB][j - offsetA] &&
  matrix[i + offsetB + offsetA][j - offsetA + offsetB];

// const checkRotatedTree = (
//   matrix: Array<Array<boolean>>,
//   D: number,
//   i: number,
//   j: number,
//   offsetA: number,
//   offsetB: number
// ): void => {
//   console.log(
//     isValid(i + offsetA, D),
//     isValid(j + offsetB, D),
//     isValid(i + offsetB, D),
//     isValid(j - offsetA, D),
//     isValid(i + offsetB + offsetA, D),
//     isValid(j - offsetA + offsetB, D),
//     matrix[i][j],
//     matrix[i + offsetA][j + offsetB],
//     matrix[i + offsetB][j - offsetA],
//     matrix[i + offsetB + offsetA][j - offsetA + offsetB],
//     i + offsetB + offsetA,
//     j - offsetA + offsetB
//   );
// };

function solve(_input: string): number | string | bigint {
  const rows = _input.trim().split(/\r?\n/);
  const DIM = rows.length;
  const MATRIX = rows.map((row) => [...row].map((x) => x === "#"));

  let count = 0;
  for (let i = 0; i < DIM; i++) {
    for (let j = 0; j < DIM; j++) {
      for (let s = 1; s < DIM; s++) {
        if (existsTree(MATRIX, DIM, i, j, s)) {
          count++;
        }
        for (let offset = 1; offset < DIM; offset++) {
          if (existsRotatedTree(MATRIX, DIM, i, j, s, offset)) {
            console.log(i, j, s, offset);
            count++;
          }
        }
      }
    }
  }

  return count;
}

console.log(solve(input));
