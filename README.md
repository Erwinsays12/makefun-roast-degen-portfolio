# Roast a Degen Portfolio

A make.fun bounty entry: a small program that writes one single-sentence
roast of a degen's crypto portfolio to `/output/entry.txt`.

Bounty: [Roast a Degen Portfolio](https://make.fun/c/u-0xb3e689-roast-a-degen-portfolio-06c657b7)

## How it works

`main.ts` writes a single fixed roast — chosen from a pool of 12 candidates
through an internal head-to-head tournament judged against the competition's
own rubric (one sentence, lands on contact, specific to degen behaviour,
no wasted words, fresh angle):

> You didn't diversify, you collected red candles the way other people collect stamps.

The roast is 84 characters, one sentence, and deterministic: every run
writes the exact same text.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set).

## License

MIT — see [LICENSE](LICENSE).
