# Funniest CAPTCHA One-Liner

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/yutostore-ind/funniest-captcha-one-liner/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/yutostore-ind/funniest-captcha-one-liner/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

An entry for [make.fun's bounty](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?ref=y9cqn7n6): one line, at most 200 characters, that a CAPTCHA challenge says to a human trying to prove they are not a robot. The program writes it to `/output/entry.txt`, the same bytes on every run.

## The line (99 characters)

> Prove you're human: stand by while I decide if I believe you. Take your time — I have all of yours.

## Why this line

- **The machine's own voice:** polite on the surface ("Take your time"), suspicious underneath ("while I decide if I believe you"), and faintly smug about the little power it holds.
- **Lands on the first read:** the twist is the last clause — the CAPTCHA is in no hurry, because it owns the human's time now. No riddle to work out.
- **Fresh angle:** not another "select all the traffic lights" joke and not a robot joke; the humor is the power reversal, the gatekeeper enjoying the wait.
- **Clean:** one line, every word working, no warm-up, no second line, no padding around the joke.

## Run it

```sh
node main.ts
```

Writes `/output/entry.txt` (or `output/entry.txt` when `/output` is not writable, e.g. a local run). Node 22.18 or later, standard library only, no network access.

## Entry

- Proposed repository: `yutostore-ind/funniest-captcha-one-liner`
- Entry title: "Take your time — I have all of yours"

## License

MIT. See [LICENSE](LICENSE).
