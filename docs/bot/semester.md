# Exams, schedules and deadlines

These commands answer only you, so you can use them in any channel.

## Exams

```
/exams
```

Shows the current **semester week**, the upcoming **colloquium weeks** and **exam sessions** with live countdowns, and the next **day off**. The countdowns are Discord timestamps: they show in your own language and stay current.

The bot's status line shows the same at a glance, e.g. "Week 5 · Прва колоквиумска недела in 10 days", and "Day off" on non-working days. Once several servers have a calendar, it points to `/quiz` instead, because a bot has one status for all servers.

## Colloquium schedule

```
/schedule course:Компјутерски мрежи
/schedule
```

With a course (pick it from the list while typing; Latin letters work too): when its colloquium is and in which rooms. Without one: today's colloquiums, or the next day with any. Times show in your own format.

The schedule comes from the faculty's published `.xlsx`, uploaded by a moderator, so it is there once SIC has published it. Courses arranged with the professor ("По договор") are listed as such.

## Deadlines

```
/deadlines [course:@Аипс]
```

The upcoming deadlines of all courses, or of one. Each has the course's full name, the title, the due date and a live countdown.

The course's role is pinged in `#deadlines` **24 hours** and **1 hour** before each deadline. To get those pings, take the course's role (the self-assign roles in the server).

## Faculty news

Announcements from the COURSES forums are posted in the news channel, with the course's role pinged above them. As with deadlines, take a course's role to be pinged for its news.
