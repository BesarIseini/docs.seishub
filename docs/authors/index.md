# Writing for SeisHub

Any logged-in student can write **quizzes** and **code problems** for the courses. They go online after a review.

## The creator

Open **Create a quiz** on the home page (or **Write a problem** on the Code page). You fill in the details, add questions one at a time from the outline, and use **Preview** to take the quiz as a student would. The creator lists anything that still needs fixing; a quiz with problems can't be previewed or sent yet.

Write in one language or several (English, Macedonian, Albanian): **Writing in** switches the language you're editing.

Instead of writing by hand, you can let an AI draft the quiz from your notes: see [Import with AI](./ai-import).

## From draft to online

| Status | Meaning |
|---|---|
| **Draft** | Only you see it. Edit as much as you like. |
| **Waiting for review** | Sent with **Submit for review**. You can take it back to edit more. |
| **Changes requested** | The reviewer sent it back with a note on what to change. |
| **Online** | Approved: it's in its course for everyone. |

Editing a quiz that's online makes a new draft; the version online stays until the new one is approved.

The reviewers are the admin and the **course reviewers and editors** of the quiz's course. They may fix small things themselves before approving, and then they write what they changed. You get a message on the site and a **Discord DM** whenever someone changes, publishes, sends back or takes down your work.

## History

**History** lists every step of a quiz or problem: created, edited, sent for review, published, sent back. Open a step to see what it changed (red before, green after) or to compare it with your current draft. **Restore this version** makes an older version the draft again. Nothing is lost: the current draft stays in the history.

## Your name

**Show my name** shows "by your name" on the site and in the Discord bot. Turn it off to post **anonymously**: only the admin and the course's reviewers see who wrote it.

## Formats

Quizzes and problems are JSON underneath. The creator writes it for you, but the formats matter for AI imports and for the quizzes kept in the SeisHub repository:

- [Quiz format](./quiz-format)
- [Randomised questions](./randomised)
- [Code problem format](./problem-format)

## Good material

- Write like the real midterm or exam: cover the important points, from easy to hard.
- Every question has exactly one correct reading and one correct answer. State units, rounding and conventions (0- or 1-based indexes, which log base) when they matter.
- Wrong options should come from real mistakes: a forgotten factor, an off-by-one, a swapped definition.
- Write a worked **explanation** for every question, and a **why** for every option. Students learn from them.
