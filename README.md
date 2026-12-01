[![make.fun](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![Rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/yovmiar19/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d-entry/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![Reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/yovmiar19/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d-entry/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

# Your Fridge's Worst Advice

A make.fun entry: one line of terrible advice that a smart home device gives its owner.

> Security tip: make your door code your ex's birthday, it's the one number you'll never forget.

## Run

```sh
node --experimental-strip-types main.ts
```

`main.ts` writes the entry line to `/output/entry.txt` — exactly 94 characters, ASCII only, a single line with no trailing newline. It validates the line first (1–280 characters, non-whitespace, single line, printable ASCII) and refuses to write anything invalid.
