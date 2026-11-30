[![make.fun · u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=pets-complain-one-line)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/iqbalbeladaz/pets-complain-one-line/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=pets-complain-one-line)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/iqbalbeladaz/pets-complain-one-line/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=pets-complain-one-line)

# Pets Complain: One Line, One Laugh

My entry for the make.fun bounty `u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1`
("Pets Complain: One Line, One Laugh", $2, deadline 2 December 2026 01:45 WIB).
One line, 140 characters or fewer, in a pet's voice complaining about its
human — judged head-to-head by an AI comedy judge.

## The line

> My human picks up my poop in a little bag and carries it home like treasure — then calls ME gross.

Why this line: it is one concrete, instantly recognisable daily ritual — the
poop bag carried home on every walk — with the reversal landing in the last
two words. The thing treated like treasure all walk long is suddenly "gross",
and the dog is the one blamed for it. A genuine grievance, a real joke, no
walks/dinner/vacuum cliché, no warm observation, nothing wasted.

## How it works

- `main.ts` — the program the harness runs (Node 22, standard library only,
  no network). It writes the line above, byte for byte, to
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.
  Deterministic: two runs write identical bytes. It refuses to write if the
  line ever falls outside the 1–140 character gate.

## Try it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
