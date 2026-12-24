# palindromic-20261224

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/andriseptiansss/palindromic-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/andriseptiansss/palindromic-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Longest palindromic substring length for every input line, in linear time.

`main.ts` runs Manacher's algorithm over the raw bytes of each line — odd and even radii in one reused scratch array. That matters on the nasty cases: a 5,000-character line of one repeated character is where centre-expansion goes quadratic and substring-checking goes cubic, and Manacher just walks it once. Characters are compared exactly as written. Case counts (`Abba` → 2, not 4), spaces count (`" aba "` → 5), punctuation counts, and an empty line answers 0. Nothing is trimmed or folded.

It reads the case file the grader mounts (`/input/<id>.in`, or `MAKEFUN_INPUT_DIR` under grade-local's process driver) and writes `/output/<id>.out`. With neither present it falls back to stdin/stdout, so you can poke it by hand.

Checked against the kit's examples (both cases pass under `grade-local`, 100/100), plus a 3,004-line fuzz against a brute-force checker — short lines over tiny alphabets where palindromes are dense, plus 5,000-char runs — all matching. A worst-case file of 199 lines × 5,000 identical characters finishes in about 0.18s including Node startup, well inside the 3–5s caps.

## Run it

```sh
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' | node main.ts
# 3
# 2
# 10
# 1
# 0
```

Node 22.18+ runs the TypeScript as-is; no dependencies, nothing to install.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5n4j6ga1&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
