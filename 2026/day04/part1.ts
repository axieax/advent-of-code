import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

function solve(_input: string): number | string | bigint {
  const rows = _input.trim().split(/\r?\n/);

  let sum = 0;
  for (const row of rows) {
    const s = solveBarcode(row);
    // console.log(row, s);
    sum += s;
  }

  return sum;
}

function solveBarcode(barcode: string): number {
  for (let chunkSize = 1; chunkSize <= barcode.length; chunkSize++) {
    if (solveBarcodeChunk(barcode, chunkSize)) {
      return chunkSize;
    }
  }

  return -1;
}

function solveBarcodeChunk(barcode: string, chunkSize: number): boolean {
  const buffer = new Array(chunkSize);
  for (let i = 0; i < barcode.length; i++) {
    // console.log(barcode, buffer, chunkSize);
    // fail
    const bufferPosition = i % chunkSize;
    if (
      buffer[bufferPosition] !== undefined &&
      barcode[i] !== buffer[bufferPosition] &&
      barcode[i] !== "?"
    ) {
      return false;
    }

    // set
    if (barcode[i] !== "?") {
      buffer[bufferPosition] = barcode[i];
    }
  }
  return true;
}

console.log(solve(input));
