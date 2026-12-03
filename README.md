# Fastest Top-10 Most Frequent Lines

An entry for the make.fun competition **Fastest Top-10 Most Frequent Lines** (`u-kin-fastest-top-10-most-frequent-lines-b60a8497`).

`main.ts` (Node 22, standard library only) reads the single case file in `/input`, counts lines byte-for-byte — split on LF only, empty lines skipped, CR kept as part of its line — and writes the ten most frequent lines with counts to `/output`, ordered by count descending with byte order breaking ties. Lines are keyed by their Latin-1 decoding, so counting identity and tie order are exactly byte identity and byte order, and the answer round-trips byte-exact.

## Run it

```sh
mkdir -p /tmp/in /tmp/out && cp case.in /tmp/in/
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Without the environment overrides it uses `/input` and `/output`, as the sandbox expects.

Each output row is `<count> <line>` and the file ends with a trailing newline; a case with no countable lines produces an empty output file.

## License

MIT

[![make.fun · u-kin-fastest-top-10-most-frequent-lines-b60a8497](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497?utm_source=github&utm_medium=readme&utm_campaign=u-kin-fastest-top-10-most-frequent-lines-b60a8497)
[![rank](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/ZKCLJW/frequent-lines-top10/rank.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kin-fastest-top-10-most-frequent-lines-b60a8497)
[![reward](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/ZKCLJW/frequent-lines-top10/reward.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497?utm_source=github&utm_medium=readme&utm_campaign=u-kin-fastest-top-10-most-frequent-lines-b60a8497)
