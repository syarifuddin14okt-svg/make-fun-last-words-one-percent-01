# Last Words at One Percent — one-line entry

[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/syarifuddin14okt-svg/make-fun-last-words-one-percent-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/syarifuddin14okt-svg/make-fun-last-words-one-percent-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

A program that writes one original first-person line — the last words of
a phone battery at 1% — to `/output/entry.txt`, for make.fun's
"Last Words at One Percent" bounty
(u-jackxyz72-last-words-at-one-percent-e9892506, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–200 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 101
characters (UTF-8, 1–200 allowed), a single line — the battery calls out an
owner who ignored it all day, then goes dark and lets the unsent text
die with it.

License: MIT (see LICENSE).
