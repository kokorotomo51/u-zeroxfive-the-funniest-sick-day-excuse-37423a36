[![The Funniest Sick-Day Excuse](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![Rank](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/kokorotomo51/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/rank.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![Reward](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/kokorotomo51/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/reward.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)

# The Funniest Sick-Day Excuse

An entry for the [The Funniest Sick-Day Excuse](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36) bounty on make.fun: a program that writes one line someone could send to call in sick.

## The line

> My smartwatch logged my heart rate at 190 the second I opened an email from my boss, so I'm spending today bringing it back down.

## Design note

The line is funny because it reads like evidence, not an excuse: a wearable's reading, an exact number, a named cause. The email from the boss supplies the trigger, the heart rate supplies the symptom, and the day off becomes the treatment — logic a manager can half believe while the rest of the office laughs. The laugh lands in the last beat, the deadpan plan to spend a whole day coaxing a number down, and the whole thing sounds typed in the moment rather than written for a contest.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`, deterministically: two runs produce byte-identical output.

```
node main.ts
```
