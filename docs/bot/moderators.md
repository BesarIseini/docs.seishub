# For moderators

These commands need **Manage Server** (`/quiz stop` needs Manage Messages for a quiz someone else started). Dates are written `2027-01-18` or `18.01.2027`; times are Skopje time.

## Adding SeisBot to a server

1. Ask SeisHub's admin for the invite link, and open it with an account that has **Manage Server**.
2. The server waits for approval. Until then only `/setup` is there, and it says so.
3. The admin approves it, chooses its university (which also decides about the code runner) and who may log in to SeisHub: every member (for invite-only servers) or members with a role. SeisBot then starts within seconds.
4. Choose the channels with `/setup`, link your roles with `/course add`, and fill the calendar with `/calendar import`.

```
/setup show
/setup channel what:Deadlines channel:#deadlines
/setup off what:Deadlines
```

| `what` | Posts |
|---|---|
| Deadlines | New deadlines and their reminders |
| Course news | COURSES posts of the courses on your `/course` list that have a `code` (FINKI servers) |
| Faculty news | Faculty-wide COURSES announcements (FINKI servers) |
| Verification log | Who verified with which name |

SeisBot needs View Channel, Send Messages and Embed Links in those channels. Everything you set belongs to your server only. The main FINKI server has no `/setup`: its channels are set by SeisHub.

If SeisBot is removed or the approval ends, your data is kept for when it comes back.

## Verification

Only in servers where SeisHub's admin turned it on. SeisBot's role has to be **above** the role it gives, with Manage Roles and Manage Nicknames.

| Command | |
|---|---|
| `/verify-panel` | Posts the **Verify** panel in the current channel (`#verify`). |

Members can't re-verify, and nicknames are locked, so fix a wrong name by hand.

## Courses

The course list links each **course role** to its full name and to the short names COURSES uses, so deadlines and news show "Algorithms and Data Structures" and ping the right role.

```
/course add role:@AIPS name:Algorithms and Data Structures code:Аипс
/course add role:@Students name:Faculty announcements code:SIC
/course list [public:true]
/course remove course:…
```

- `code` matches the start of the COURSES course name up to a separator (dash, slash, underscore, space), ignoring case and Cyrillic vs Latin: `Аипс`, `аипс` and `AIPS` all match `Аипс-2026/2027/Z-…`. In every server but the main one, only news of courses on this list is posted.
- Several codes, comma-separated: `code:CNS-AD, КМБ` (an English and a Macedonian course page, or a name that changed).
- Running `/course add` again with the same role updates it; leaving `code` out keeps the codes, `code:-` clears them.
- A course without a code still works for deadlines; its news just isn't pinged.

## Calendar

```
/calendar import
/calendar add name:Дополнителен колоквиум start:20.01.2027 [end:…]
/calendar remove event:…
/calendar semester name:Зимски семестар start:01.10.2026 end:12.01.2027
```

`/calendar import` opens a form: paste FINKI's academic calendar as published (finki.ukim.mk → Студии → Академски календар). It replaces every date, so importing a corrected version is safe. The bot reads:

- a section line ending in `:` (`Зимски семестар:`) followed by `Настава: … и …` → a semester (first to last teaching day), used for the week number;
- any other `Name: date` or `Name: date - date` line → a date shown in `/exams`;
- `Неработни денови: …` → days off.

Dates that ended more than 60 days ago are dropped.

## Deadlines

```
/deadline add course:@Аипс title:Лабораториска вежба 3 date:20.11.2026 [time:23:59]
/deadline remove deadline:…
```

Adding posts the deadline in `#deadlines` without a ping; the role is then pinged 24 hours and 1 hour before. A deadline less than a day away pings right away instead. Closed deadlines are kept for a week.

## Colloquium schedule

```
/schedule-import file:<the .xlsx> [title:Прва колоквиумска недела]
```

Upload the SIC `.xlsx` as it is; it replaces the previous schedule. The bot reads one sheet per day, rooms from row 2, half-hour times from column A, and each exam's merged block. If it finds no exams, the reply says what it expected (the exam session schedule may use another layout).

## Faculty news

```
/news resend [count:1] [ping:false]
```

Posts the newest announcements from the inbox again (up to 10), replacing the earlier copies; `ping:true` pings the roles again.

## Quizzes

```
/quiz-channel set course:APS channel:#aps
/quiz-channel remove course:APS
/quiz-channel list
/quiz-reload
```

- `/quiz-channel set` makes the bot announce new quizzes of that course in that channel. The first run only records which quizzes exist, so nothing old is posted.
- `/quiz-reload` reads the quiz list from SeisHub now, e.g. right after publishing new quizzes (otherwise it happens about every ten minutes).

## Testing posts

```
/test news [course:@AIPS] [ping:true]
/test deadline course:@AIPS [ping:true]
```

Preview posts in a private channel. `/test news` builds a sample COURSES email with the course's code, runs it through the real parser and course matching, and says whether the course matched. `/test deadline` posts the new, 24-hour and last-call versions. Test posts say "Test" and ping nobody unless `ping:true`; then the reply warns if the bot isn't allowed to ping the role.
