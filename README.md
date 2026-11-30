[![make.fun · u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4.svg)](https://make.fun/c/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/Luecria/fast-word-counter/rank.svg)](https://make.fun/c/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/Luecria/fast-word-counter/reward.svg)](https://make.fun/c/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)

# Fast Word Counter

`main.ts` reads the sole `.in` file from `/input` and writes its top ten case-insensitive ASCII-letter words to `/output`. It scans the input as bytes, folds only `A-Z`, counts words in a `Map`, and keeps a bounded ten-item selection before sorting the final answer.

Run locally with Node 22:

```sh
node main.ts
```

For local test directories, set `INPUT_DIR` and `OUTPUT_DIR`; they default to `/input` and `/output`.

## Development examples

| Example | Result |
| --- | --- |
| ex1-brief | byte-exact |
| ex2-brief | byte-exact |
| ex3-no-letters | byte-exact |
| ex4-ties-case-digits | byte-exact |
| ex5-non-ascii | byte-exact |
| ex6-long-word | byte-exact |

Referral: [make.fun/r/t2m0zqpw](https://make.fun/r/t2m0zqpw) (`t2m0zqpw`).
