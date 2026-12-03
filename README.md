# Fastest Top-10 Most Frequent Lines — make.fun entry

Competition: u-kin-fastest-top-10-most-frequent-lines-b60a8497 ("Fastest Top-10 Most Frequent Lines")

## Approach

The entry is a single-file Node program (`main.ts`, standard library only) built around byte-exact semantics and one linear pass per input file. The I/O contract is file-based: the program reads every `<name>.in` file in the input directory (`$MAKEFUN_INPUT_DIR`, default `/input`) and writes a matching `<name>.out` file in the output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). Input bytes are decoded as Latin-1, which maps each byte to exactly one character, so no byte can be altered by decoding and string comparison order is byte order. Lines are split on LF only — a CR stays part of the line it terminates — empty lines are skipped, and occurrences of each distinct line are counted in a `Map`. The winners are the top 10 lines ordered by count descending with ties broken by ascending byte order of the line, emitted as `<count> <line>` rows, LF-joined with a trailing LF; an input with no non-empty lines produces an empty output file. Because counting is a single hash-map pass and only the distinct lines are ever sorted, the runtime stays proportional to the input size plus a small sort, which is what a sprint-format challenge rewards.

## Run

```sh
MAKEFUN_INPUT_DIR=/path/to/inputs MAKEFUN_OUTPUT_DIR=/path/to/outputs node main.ts
```

[![Competition](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497.svg)](https://make.fun/c/u-kin-fastest-top-10-most-frequent-lines-b60a8497?utm_source=github&utm_medium=readme&utm_campaign=frequent-lines-top10)
[![Rank](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/ZKCLJW/frequent-lines-top10/rank.svg)](https://make.fun/c/u-kin-fastest-top-10-most-frequent-lines-b60a8497?utm_source=github&utm_medium=readme&utm_campaign=frequent-lines-top10)
[![Reward](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/ZKCLJW/frequent-lines-top10/reward.svg)](https://make.fun/c/u-kin-fastest-top-10-most-frequent-lines-b60a8497?utm_source=github&utm_medium=readme&utm_campaign=frequent-lines-top10)
