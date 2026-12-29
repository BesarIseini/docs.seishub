# SeisBot

SeisBot is SeisHub's Discord bot. It plays SeisHub quizzes in the connected servers and keeps track of the semester: exam weeks, colloquium rooms, deadlines and faculty news.

| Command | What it does | Who sees the reply |
|---|---|---|
| [`/quiz play`](./quizzes#on-your-own) | A SeisHub quiz just for you | Only you |
| [`/quiz live`](./quizzes#live) | A quiz for the whole channel, against the clock | The channel |
| [`/quiz race`](./quizzes#race) | A quiz for the whole channel, everyone at their own pace | The channel |
| [`/course-overview`](./quizzes#overviews) | Every topic of a SeisHub course with its quizzes and problems | The channel |
| [`/seishub-overview`](./quizzes#overviews) | Every SeisHub course with its totals | The channel |
| [`/exams`](./semester#exams) | The semester week, colloquium weeks, exam sessions, the next day off | Only you |
| [`/schedule`](./semester#colloquium-schedule) | When and in which rooms a colloquium is | Only you |
| [`/deadlines`](./semester#deadlines) | Upcoming course deadlines | Only you |

Every server has its own calendar, schedule, deadlines and channels, filled in by its moderators: see [For moderators](./moderators). To get SeisBot into another server, see [Adding SeisBot](./moderators#adding-seisbot-to-a-server).

## Getting in

This is for servers where SeisBot does the verification, like the main FINKI server. There, new members only see `#verify`. Press **Verify** and type your **first name**; the bot sets it as your nickname and gives you the **Verified** role, which opens the rest of the server.

- Names can be in any script (Latin, Cyrillic, ë, ç…), with spaces, hyphens or apostrophes between parts. All-lowercase or all-caps names are capitalised for you; mixed case is kept as typed.
- You can't change your nickname yourself afterwards. Ask a moderator if it's wrong.
- In these servers, being verified is also what lets you [log in to SeisHub](../guide/account).
