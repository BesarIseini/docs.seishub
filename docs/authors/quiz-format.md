# Quiz format

A quiz is one JSON object. The creator and the AI import produce it; quizzes kept in the SeisHub repository are files under `public/quizzes/<courseId>/<key>.json`, checked by `npm run quizzes`.

## A small example

```json
{
  "courseId": "APS",
  "topicId": "sorting",
  "category": "Midterm",
  "title": {"en": "Sorting: midterm practice"},
  "description": {"en": "Running times and stability."},
  "languages": ["en"],
  "defaultLanguage": "en",
  "duration": 600,
  "timed": true,
  "shuffleQuestions": false,
  "markdown": true,
  "math": true,
  "questions": [
    {
      "type": "single_choice",
      "question": {"en": "What is the worst-case running time of quicksort?"},
      "points": 1,
      "explanation": {"en": "**What's asked:** the worst case of quicksort.\n\n**Answer:** $O(n^2)$.\n\n**Watch out:** $O(n \\log n)$ is the average case."},
      "options": [
        {"text": {"en": "$O(n^2)$"}, "correct": true, "why": {"en": "Already sorted input with the first element as pivot does this."}},
        {"text": {"en": "$O(n \\log n)$"}, "correct": false, "why": {"en": "That's the average case."}}
      ]
    },
    {
      "type": "true_false",
      "question": {"en": "Counting sort compares elements with each other."},
      "points": 1,
      "answer": false,
      "explanation": {"en": "**Answer:** false: it counts how often each key occurs."}
    }
  ]
}
```

## Quiz fields

| Field | |
|---|---|
| `courseId`, `topicId` | The course and (optional) topic. |
| `category` | `Lecture`, `Laboratory`, `Midterm`, `Practical` or `Exam`. |
| `title`, `description` | Title up to 120 characters; a one- or two-sentence description. |
| `languages`, `defaultLanguage` | The languages the quiz is written in, and the fallback. |
| `duration`, `timed` | Seconds; with `timed: true` it's a countdown. |
| `shuffleQuestions` | `false` when questions build on each other. |
| `markdown`, `math` | Markdown texts; LaTeX math (`$x^2$`, `$$…$$`). |
| `access` | Optional: `"login"` or `"everyone"`. Leave it out to follow the course. |
| `tags` | A few short words. |

In repository files there are also `formatVersion` (1), `key` (never change it once published: history and statistics are tied to it), `revision` (bump it when questions or answers change) and `date`. The creator adds these itself.

## Texts and languages

Every visible text is either a plain string (the same in every language) or one string per language:

```json
"question": {"en": "What is 5 + 5?", "mk": "Колку е 5 + 5?", "sq": "Sa bëjnë 5 + 5?"}
```

If a quiz has two languages, every text needs both. Lists of accepted answers are per language too: `{"en": ["bubble sort", "bubblesort"]}`.

With `"markdown": true`, texts can use **bold**, *italic*, `` `code` ``, lists, tables and code blocks; everything else is shown as typed, so `Map<K, V>` needs no escaping. HTML isn't allowed in texts, except plain `<table>` tags in a table block.

## Question types

Every question has `type`, `question` and `points`, and optionally `negativePoints`, `content`, `explanation`, and [`vars`](./randomised).

| `type` | Answer fields |
|---|---|
| `single_choice` | `options: [{"text", "correct", "why"}]`, exactly one correct |
| `multiple_choice` | the same, one or more correct |
| `true_false` | `answer: true` or `false` |
| `short_text` | `answers` (every accepted spelling), `mistakes` (letters of typo allowed) |
| `long_text` | optional model `answer` |
| `numeric` | `answer`, `tolerance`: `{"type": "strict"}`, `{"type": "absolute", "value": 0.01}`, `{"type": "percentage", "value": 5}` or `{"type": "range", "min", "max"}` |
| `fill_in_the_blanks` | `blanks: [{"type": "string" \| "number" \| "select", "textBefore", "textAfter", "answer", …}]` |
| `ordering` | `items` and `correctOrder`; `layout`: `verticalNumbered` or `horizontal` |
| `matching` | `slots: [{"textBefore", "textAfter", "answer"}]` and a `bank` with extra distractors |
| `image_hotspot` | `image`, `hotspots: [{"x", "y", "answer"}]` (percent of the image), `bank` |
| `code_completion` | `language`, `template` with `[[0]]`, `[[1]]`… gaps, `blanks` |
| `group` | a shared scenario with `questions` inside (simple types only) |
| `code` | `problem`: the key of a code problem, or `"@ref"` of one in the same import |
| `info` | text only, no points |
| `written` | a task solved on paper: `answers` (checked numbers), `solution`, `rubric` |
| `diagram` | a UML drawing task: `kind`, `solution` (draw.io XML), `checklist` |
| `web` | a web page task: `solution`, `tests`, `rubric` |
| `algorithm` | a search, game tree or constraint problem done by hand: `task` ([reference](./reference/algorithms)) |

Every field of every type, with examples: [Questions reference](./reference/questions), and for the three task types [diagram, written and web](./reference/tasks).

## Content blocks

`content` adds up to 10 blocks under the question text:

```json
{"type": "code", "language": "c", "code": "int a[] = {3, 1, 2};"}
{"type": "table", "table": {"en": "<table><tr><th>x</th><td>1</td></tr></table>"}}
{"type": "math", "tex": "\\sum_{i=1}^n i = \\frac{n(n+1)}{2}"}
{"type": "chart", "chart": {"kind": "distribution", "dist": "norm", "params": [0, 1], "shade": [{"from": 1.96}]}}
{"type": "drawio", "xml": "<mxGraphModel>…</mxGraphModel>"}
```

Also `text`, `image`, `video` and `audio`. R code blocks get a **Run** button. All blocks and chart kinds: [Content blocks reference](./reference/content).

## Explanations

Every question should have an `explanation`, a worked solution with these labelled parts in order (leave out what doesn't apply):

- **What's asked:** the task in one line, with the given values.
- **Idea:** the key insight or method (optional).
- **Formula:** the definition or formula, with symbols explained.
- **Numbers** or **Steps:** the formula with the numbers put in, or numbered steps.
- **Answer:** the result, rounded as asked, with units.
- **Watch out:** the typical mistake.

Choice options get a `why` each: why the right one is right, and the misconception behind each wrong one. Numeric answers and number blanks can have `traps`, the 1–3 most likely wrong results, each with a note on what went wrong:

```json
"traps": [{"answer": 16, "note": {"en": "That's (n − 1)²: the passes get shorter."}}]
```
