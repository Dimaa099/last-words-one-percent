# Last Words at One Percent

[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Dimaa099/last-words-one-percent/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Dimaa099/last-words-one-percent/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506): the last words of a phone battery at 1% before the screen goes black.

## The line

> I held on to my last 1% just to tell you: your screen time today was 9 hours 41 minutes.

## Why it lands

The battery doesn't beg for a charger or say a generic goodbye — it spends
its final percent on a parting shot at its owner: the phone it kept alive all
day was used for 9 hours 41 minutes of screen time, and it wants the owner to
know it kept count. A true dying-battery detail (the last 1%, held on to),
a punchline the reader wants to send to a friend, and a fresh angle — the
battery as a witness that finally talks back.

## How it works

`main.ts` (Node 22+, stdlib only, no network) holds the single line, validates
the competition gate — one line, 1–200 characters, not only whitespace — and
writes it to `/output/entry.txt`:

```sh
node main.ts
```

Verify the gate against what the program actually writes:

```sh
node test.mjs
```

`test.mjs` runs `main.ts` with `ENTRY_OUTPUT` pointed at a temp file and checks
the sealed scorer's conditions on the file itself — 1–200 characters, one
line, not only whitespace, no trailing newline. The grader runs with no
`ENTRY_OUTPUT` set, so it always writes `/output/entry.txt`.
