# The World in One Day — 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/jakiww/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/jakiww/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

A one-image newspaper front page summing up the world's news of
Friday, 27 November 2026, built for the
[make.fun bounty "Sum up 27 November's world news in one image"](https://make.fun/bounty/news-image-20261127).
Play code: `makefun-glove-pony-raven`.

## The six stories

1. **Kuwait drone strike kills two Italians** — two Rheinmetall
   technicians dead in a drone attack on Kuwait; Iran blamed, denies role.
2. **Zelenskyy warns of a new Russian mass strike** — Trump pressed
   Putin to pull back; Kyiv was hit overnight, seven wounded.
3. **Thanksgiving storms cut power to one million** — Macy's parade
   postponed for the first time in a hundred years.
4. **New Zealand coalition one seat short** — the National-led bloc
   holds 65 of 130 seats and needs a centrist partner to govern.
5. **De Cos chosen as next ECB president** — the former Spain central
   bank chief succeeds Christine Lagarde on 7 February.
6. **Ebola cases pass 12,000 in Congo** — 12,021 cases and 5,904
   deaths as fighting disrupts aid.

## Layout

A masthead ("THE WORLD IN ONE DAY") with the exact date
"Friday, 27 November 2026" at the top, then six panels in a
2-column by 3-row grid. Each panel pairs a flat illustration
with a short all-caps caption bar and one factual detail line,
so a reader who missed the day can tell what happened from the
image alone. The image is 1024 by 1024 pixels, JPEG bytes,
375,500 bytes — inside the gate limits — and was viewed and
checked for spelling, date and legibility before submitting.

## How it works

`main.ts` copies the bundled `entry.png` to the output directory
(`MAKEFUN_OUTPUT_DIR`, default `out`). The program runs with no
network and writes the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
