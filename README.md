# high-protein-bowl

[![make.fun · u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700](https://make.fun/badge/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700.svg)](https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700)
[![rank](https://make.fun/badge/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700/mist260314/high-protein-bowl/rank.svg)](https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700)
[![reward](https://make.fun/badge/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700/mist260314/high-protein-bowl/reward.svg)](https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700)

A snack for make.fun's **One Bowl, Five Minutes: Best
High-Protein Snack**
(https://make.fun/bounty/u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700).

A smoky tuna, white bean, and lemon-yogurt crunch bowl: no
cooking, one bowl, five timed minutes, and about 49g of protein
from ingredients that need nothing but a can opener and a knife.
Greek yogurt whisked with lemon, Dijon, and smoked paprika does
the job mayo usually does, while cucumber and celery keep every
bite crunchy.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` does the protein maths itself and validates the entry
before writing `entry.txt`: the component grams must add up to
the headline figure, and the timed steps must fit inside the
five minutes the brief promises.
