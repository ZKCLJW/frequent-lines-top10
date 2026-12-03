// Fastest Top-10 Most Frequent Lines — entry program (Node 22).
//
// Reads the single file in /input (<id>.in), counts its lines byte for
// byte, and writes the 10 most frequent lines with their counts to
// /output/<id>.out. Lines are split on the LF byte only; empty lines are
// not counted; a CR byte is part of its line. Ordering is by count,
// highest first, ties broken by byte order.
//
// Method: one pass over the bytes. Each line is keyed in a Map by its
// Latin-1 decoding — one character per byte — so Map identity is byte
// identity, and the ordinary string "<" on those keys is exactly byte
// order (code points 0..255 compare as their byte values, and a prefix
// sorts before the longer string). The answer is written back as
// Latin-1, so every byte round-trips unchanged. A Map (not a plain
// object) keeps lines like "__proto__" and "constructor" honest, and
// scanning the buffer directly avoids any chunk-boundary line splits.
//
// Edge cases, all deliberate: a final line with no trailing LF still
// counts (the scan treats end-of-buffer as a line end); a file with no
// countable lines at all yields an empty .out file, not an error; and
// when fewer than ten distinct lines exist, all of them are printed.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LF = 10;

function main(): void {
  const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
  if (!name) throw new Error("no .in file in input dir");
  const data = readFileSync(join(inDir, name));

  const counts = new Map<string, number>();
  let start = 0;
  for (let i = 0; i <= data.length; i++) {
    if (i === data.length || data[i] === LF) {
      if (i > start) {
        const key = data.toString("latin1", start, i);
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
      start = i + 1;
    }
  }

  const entries = [...counts.entries()];
  entries.sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
  });

  let out = "";
  const top = Math.min(10, entries.length);
  for (let i = 0; i < top; i++) {
    out += `${entries[i][1]} ${entries[i][0]}\n`;
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), out, "latin1");
}

main();
