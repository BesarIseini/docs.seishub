# Discord bot

The FINKI Discord server's bot plays SeisHub quizzes right in Discord.

## Playing quizzes

- **In a channel:** everyone plays together, either in **live rounds** (one question at a time for everyone) or **at their own pace**.
- **Privately:** just you and the bot.
- It plays choice questions and questions with a typed answer. Results are shown in Discord.

Not every question type works in Discord. Questions the bot can't show (code, diagrams, web pages, randomised and paper tasks, information items) are **skipped**, and you're told how many. Quizzes where fewer than half of the questions can be shown aren't offered.

## Overview commands

| Command | Shows |
|---|---|
| `/course-overview` | Every topic of a course, with its quizzes, questions and code problems. |
| `/seishub-overview` | Every course with its totals. |

Anyone can use them, and they post in the channel.

## New quizzes

When new quizzes go online, the bot announces them in the course's channel: one message per quiz when there are a few, a summary with counts when many come at once.

Community quizzes are shown "by" their author, unless the author posted anonymously.
