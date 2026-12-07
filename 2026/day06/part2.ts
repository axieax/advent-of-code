import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const inputPath = resolve(import.meta.dirname, process.argv[2] ?? "input.txt");
const input = readFileSync(inputPath, "utf8");

const KNOWN_COORDS = new Map([
  [1, [47, 30]],
  [2, [29, 59]],
  [3, [56, 35]],
]);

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

  const corners = new Set(
    lightMap
      .entries()
      .filter((x) => x[1].size === 2)
      .map((x) => x[0])
  );

  // A - B
  // C - D
  return bfs(lightMap, corners);
}

const getEdge = (
  start: number,
  lightMap: Map<number, Set<number>>,
  corners: Set<number>,
  cornerA: number
): number[] => {
  let curr = start;
  const visited = new Set([cornerA, curr]);

  const edge = [cornerA, start];
  while (!corners.has(curr)) {
    const links = lightMap.get(curr)!;
    const next = links
      .values()
      .filter((link) => lightMap.get(link)!.size < 4 && !visited.has(link))
      .next().value!;
    visited.add(next);
    curr = next;

    edge.push(curr);
  }
  return edge;
};

const fillMatrix = (
  lightMap: Map<number, Set<number>>,
  matrix: number[][]
): number[][] => {
  const edgeLength = matrix[0].length;
  for (let i = 1; i < edgeLength; i++) {
    for (let j = 1; j < edgeLength; j++) {
      const left = matrix[i][j - 1];
      const top = matrix[i - 1][j];
      matrix[i][j] = lightMap
        .get(left)!
        .intersection(lightMap.get(top)!)
        .values()
        .filter((x) => x !== matrix[i - 1][j - 1])
        .next().value!;
    }
  }

  return matrix;
};

const bfs = (
  lightMap: Map<number, Set<number>>,
  corners: Set<number>
): string => {
  const cornerA = corners.values().next().value!;
  const [aNeighbourRight, aNeighbourDown] = lightMap.get(cornerA)!;

  const leftEdge = getEdge(aNeighbourDown, lightMap, corners, cornerA);
  let matrix: number[][] = leftEdge.map((start) => [start]);

  const topEdge = getEdge(aNeighbourRight, lightMap, corners, cornerA);
  matrix[0] = topEdge;
  const edgeLength = matrix[0].length;

  // fill
  matrix = fillMatrix(lightMap, matrix);
  const relativeCoords = new Map<number, Array<number>>();
  for (let i = 0; i < edgeLength; i++) {
    for (let j = 0; j < edgeLength; j++) {
      const val = matrix[i][j];
      if (KNOWN_COORDS.has(val) || val === 2026) {
        relativeCoords.set(val, [i, j]);
      }
    }
  }

  const normalizedKnownCoords = normalizeCoords(KNOWN_COORDS);
  let normalizedRelativeCoords = normalizeCoords(relativeCoords);

  while (
    normalizedRelativeCoords
      .entries()
      .filter((entry) => [2, 3].includes(entry[0]))
      .every((entry) => {
        const knownCoords = normalizedKnownCoords.get(entry[0])!;
        const relativeCoords = entry[1];
        return !(
          relativeCoords[0] === knownCoords[0] &&
          relativeCoords[1] === knownCoords[1]
        );
      })
  ) {
    for (const [id, coord] of normalizedRelativeCoords) {
      normalizedRelativeCoords.set(id, rotateCoord(coord));
    }
  }

  let relativeCoord2026 = normalizedRelativeCoords.get(2026)!;
  console.log(normalizedRelativeCoords);
  const [x, y] = [
    KNOWN_COORDS.get(1)![0] + relativeCoord2026[0],
    KNOWN_COORDS.get(1)![1] + relativeCoord2026[1],
  ];

  return `${x},${y}`;
};

const normalizeCoords = (
  coords: Map<number, Array<number>>
): Map<number, Array<number>> => {
  // normalized coords (1: (0, 0))
  const relativeCoord1 = coords.get(1)!;
  return new Map(
    Array.from(coords, ([key, value]) => [
      key,
      [value[0] - relativeCoord1[0], value[1] - relativeCoord1[1]],
    ])
  );
};

const rotateCoord = (coord: Array<number>): Array<number> => {
  return [coord[1], -coord[0]];
};

console.log(solve(input));
