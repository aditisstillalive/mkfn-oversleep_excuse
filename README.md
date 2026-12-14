# mkfn-oversleep_excuse

[![bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/aditisstillalive/mkfn-oversleep_excuse/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/aditisstillalive/mkfn-oversleep_excuse/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

Entry for the make.fun bounty **The Funniest Excuse You Overslept With**: one line, at most 120 characters.

`main.ts` holds the shortlist of candidate excuses, checks each against the gate (UTF-8, 1–120 characters, not blank), and writes the chosen line to `/output/entry.txt`.

```sh
node main.ts                     # writes /output/entry.txt
OUTPUT_DIR=out node main.ts      # local run
```

MIT licensed.
