// make.fun entry — Fastest Top-10 Most Frequent Lines (u-kin-fastest-top-10-most-frequent-lines-b60a8497)
//
// A speed-first, byte-exact implementation of the "top 10 most frequent
// lines" contract:
//
//   * Input and output are file-based. Every "<name>.in" file in the input
//     directory produces a "<name>.out" file in the output directory.
//   * Bytes are decoded as Latin-1, so each byte is exactly one character:
//     byte identity is preserved end to end and string comparison order is
//     byte order.
//   * Lines are split on LF ("\n") only. A trailing empty segment (from a
//     final newline) and any other empty lines are skipped.
//   * The 10 most frequent distinct lines win, ordered by count descending;
//     ties are broken by ascending byte order of the line itself.
//   * Each output row is "<count> <line>", rows are LF-joined, and the file
//     ends with a trailing LF. An input with no non-empty lines yields an
//     empty output file.
//
// The whole job is a single linear pass per file plus one sort of the
// distinct lines, using only the Node standard library.
//
// Edge cases that decide correctness here:
//
//   * CR is data, not a line ending. Because the split is on LF only, a
//     CRLF-terminated line keeps its trailing "\r" as part of the line:
//     "abc\r" and "abc" are two different lines with different counts, and
//     the "\r" (byte 0x0D) also participates when ties are sorted by byte
//     order. Stripping it would silently merge distinct lines.
//   * The tie-break is a total order. Counts tie constantly in practice
//     (every line that occurs once, for example), so the comparator must
//     never leave order to chance: count descending, then the line's own
//     bytes ascending. With Latin-1 decoding, JavaScript's code-unit
//     comparison on these strings is exactly byte comparison.
//   * A file that is empty, or contains only newlines, has no countable
//     lines at all; its output is a zero-byte file, not a file containing
//     a single blank row.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;

  // Latin-1 keeps a 1:1 byte<->char mapping, so no byte can be mangled by
  // decoding and re-encoding, and "<" on these strings is byte order.
  const text = readFileSync(join(inputDir, name)).toString("latin1");

  const counts = new Map();
  for (const line of text.split("\n")) {
    if (line.length === 0) continue; // skip empty lines
    counts.set(line, (counts.get(line) ?? 0) + 1);
  }

  const ranked = [...counts.entries()];
  ranked.sort((a, b) => {
    if (a[1] !== b[1]) return b[1] - a[1]; // higher count first
    if (a[0] < b[0]) return -1; // tie: ascending byte order of the line
    if (a[0] > b[0]) return 1;
    return 0;
  });

  const top = ranked.slice(0, 10);
  const out =
    top.length === 0
      ? ""
      : top.map(([line, count]) => `${count} ${line}`).join("\n") + "\n";

  const outName = name.slice(0, name.length - ".in".length) + ".out";
  writeFileSync(join(outputDir, outName), out, "latin1");
}
