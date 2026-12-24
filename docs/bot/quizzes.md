# Quizzes in Discord

Every SeisHub quiz that fits Discord can be played in the server. Pick the quiz while typing its course or title; the list fills in as you type.

## On your own

```
/quiz play quiz:… [questions:10] [language:…]
```

Only you see the questions. `questions`: how many (1–25, default 10). `language`: English, Macedonian or Albanian (default: the quiz's own).

## Live

```
/quiz live quiz:… [questions:10] [seconds:25] [language:…]
```

The whole channel plays together, one question at a time, against the clock (`seconds`: 10–90 per question, default 25; up to 20 questions).

- A right answer scores **500 points plus up to 500 for speed**.
- Your first answer counts, and nobody sees it until the time is up.
- A quiz that nobody answers twice in a row stops by itself.

## Race

```
/quiz race quiz:… [questions:10] [minutes:10] [language:…]
```

The whole channel plays the same quiz, everyone at their own pace. Press **Play** to get the questions privately; the message in the channel keeps the **leaderboard** (points first, then time). Pressing Play again continues where you were. The race stays open for `minutes` (2–30, default 10).

## Stopping

`/quiz stop` ends the quiz running in this channel. The person who started it can stop it, and so can moderators. One channel runs one live quiz or race at a time.

## Scoring

- **Live:** 500 for a right answer plus up to 500 for speed.
- **On your own and races:** the quiz's own points. Multiple choice gives a share per right option and takes one away per wrong one; a typed answer with an allowed typo earns 80%.

## What can be played

Discord can show these question types:

- **single choice**, **multiple choice** and **true/false**, answered with buttons;
- **short text** and **numeric**, typed into a pop-up;
- the parts of a **group**, asked one by one.

Everything else stays on the website: code, diagrams, web pages, tasks solved on paper, algorithms by hand, randomised questions, information items, and questions whose options are pictures, that show video or audio, or that build on an earlier answer. The bot says how many questions were left out and why. **A quiz is offered only if at least half of its questions can be played.**

Nothing is saved: results exist only in Discord, and a restart of the bot ends running quizzes. Play on [seishub.dev](https://seishub.dev) to keep your history and statistics.

## Overviews

| Command | Shows |
|---|---|
| `/course-overview course:NP` | Every topic of a course: its quizzes (with question counts) and code problems. |
| `/seishub-overview` | Every course with its number of quizzes and code problems. |

## New quizzes

When new quizzes go online on SeisHub, the bot posts them in the course's channel (where a moderator linked one): one message per quiz with **Open on SeisHub** and **Play here** when there are up to 5, or one summary counted per topic when there are more. New versions of existing quizzes aren't announced.

The quiz list is read from SeisHub when the bot starts and about every ten minutes, so a quiz published a minute ago may take a few minutes to appear.
