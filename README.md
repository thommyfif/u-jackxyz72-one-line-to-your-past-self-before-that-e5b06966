# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/thommyfif/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/thommyfif/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for [One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966) on make.fun — one line addressed to your past self, moments before that trade.

## The line

> You are about to pay $180 in gas to buy $50 of a coin that goes to zero by Tuesday.

The warning that would have stopped the trade is not about the price
going down — it is about the trade's own costs killing it before the
market does: $180 of gas to buy $50 of a coin that is worth nothing by
Tuesday. No "don't buy the top", no "don't FOMO in" — the absurd
mechanics of the trade itself are the argument against it.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes exactly that one
line to `/output/entry.txt` — 83 characters, one line, UTF-8 — and
chmods only the file itself to 0644, never the output directory.

Run it locally:

```
MAKEFUN_OUTPUT_DIR=/tmp/past-self-out node main.ts
```

## License

MIT
