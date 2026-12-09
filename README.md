# The One-Sentence Office Joke-Off

Entry for make.fun's "The One-Sentence Office Joke-Off" bounty
(`u-pucuys-the-one-sentence-office-joke-off-58c79c87`).

A program that writes one original office-life joke in exactly one
sentence, under 200 characters:

> Monday's stand-up ran so long that the weekend felt like a rumor
> someone started in another department.

The joke is 103 characters. Setup: a Monday stand-up that drags on.
Turn: the weekend stops feeling real and becomes office gossip — a
rumor, started in another department.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.txt` (103 characters). Node 22.18+ (the grader runs
Node 22). Standard library only, no input, no network, deterministic.

## Status

Built locally on 2026-12-09. Not submitted — waiting for the user's
confirmation. Entry closes 2026-12-11 05:45 Beijing time.
