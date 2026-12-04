# The World — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Hendr1010/news-image-20261204-entry/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Hendr1010/news-image-20261204-entry/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

Entry for the make.fun bounty **news-image-20261204**: sum up 4 December's world news in one image.

The image is a newspaper front page for Friday 4 December 2026. Its lead stories are Kyiv's day of mourning after three days of Russian daylight strikes (13 killed in the capital, 33 across Ukraine), the oil tanker that exploded after hitting a sea mine in the Strait of Hormuz, and Bitcoin's 14% plunge to near $51,000 after the NSA's post-quantum encryption warning — 25 stories in all, with a numbers panel, a world map, a DATE CHECK box, and 12 more stories. The DATE CHECK is the point of this page: the day is dated by the rule that 4 December begins at 10:00 UTC on 3 December (the first time zone), so Warren Buffett's death (1 December), the Kim–Xi visit (1–3 December), the Europa Clipper flyby (3 December 20:14 UTC), the Mauritania boat (capsized 1 December), the Estonia border closure (3 December), the Epstein-files vote (2 December) and the Alaska quake (29–30 November) are all left out. Two numbers other front pages get wrong are corrected here: the Kyiv toll is 13 in the capital, not 25 (25 was the toll across Ukraine on 2 December), and the chess score is Sindarov leading Gukesh 5–3 after Game 8, with Game 9 played today.

## How it runs

`main.ts` (Node, standard library only) finds `entry.png` next to itself — from the program file's own location, never from the working directory — and copies it byte-for-byte to `/output/entry.png`, then checks the copy against the same limits the grader enforces (PNG, at most 1 MiB, at most 1024×1024).
