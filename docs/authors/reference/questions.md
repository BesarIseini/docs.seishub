# Questions reference

Every field of every question type, with an example. Texts marked *text* are a plain string or one string per language (see [Texts and languages](../quiz-format#texts-and-languages)).

## Fields every question has

| Field | Type | |
|---|---|---|
| `type` | string | The question type (sections below). |
| `question` | *text* | The question. Optional for `code`. |
| `points` | number ≥ 0 | Points for a full answer. Ignored for `group`, `info`, `diagram`, `written` and `web`, which are worth the sum of their parts. |
| `negativePoints` | number ≥ 0 | Taken off for a wrong answer. |
| `content` | list | Up to 10 [content blocks](./content) under the question: code, tables, math, charts, pictures, diagrams. |
| `explanation` | *text* | The worked solution, shown in Learning mode from the start, in Practice after answering, and in the review. |
| `fixedOrder` | boolean | Never shuffle this question's options. |
| `id`, `dependsOn` | integer | `dependsOn: 3` keeps this question right after the one with `id: 3`, and drops it with it when questions are picked at random. |
| `vars`, `where` | object, list | [Randomised numbers](../randomised). |
| `required` | boolean | Marks the question as one that must be answered. |

## single_choice

One correct option. `options` (at least 2): `{"text", "correct", "why"}`, or `{"image", "correct", "why"}` for picture options (all options of a question are text, or all are pictures).

```json
{
  "type": "single_choice",
  "question": {"en": "Which traversal of a BST lists the keys in sorted order?"},
  "points": 1,
  "options": [
    {"text": {"en": "In-order"}, "correct": true, "why": {"en": "Left subtree, node, right subtree: smaller keys first."}},
    {"text": {"en": "Pre-order"}, "correct": false, "why": {"en": "The root comes first, before the smaller keys."}},
    {"text": {"en": "Level order"}, "correct": false, "why": {"en": "Goes by depth, not by key."}}
  ],
  "explanation": {"en": "**Answer:** in-order."}
}
```

## multiple_choice

Like `single_choice`, with one or more correct options. Partly right answers get part of the points.

## true_false

```json
{"type": "true_false", "question": {"en": "A heap is a binary search tree."}, "points": 1, "answer": false}
```

## short_text

A word or a short phrase. `answers`: every accepted spelling, compared without case (per language: `{"en": [...], "mk": [...]}`). `mistakes`: how many wrong letters are still accepted.

```json
{"type": "short_text", "question": {"en": "Which data structure does BFS use?"}, "points": 1, "answers": {"en": ["queue", "a queue"]}, "mistakes": 1}
```

## long_text

A longer answer the student compares with the model `answer` themselves. Not graded automatically.

## numeric

| Field | |
|---|---|
| `answer` | A number, or with `vars` a formula `"=…"`. |
| `tolerance` | `{"type": "strict"}`, `{"type": "absolute", "value": 0.01}`, `{"type": "percentage", "value": 5}` or `{"type": "range", "min": 1, "max": 2}`. |
| `traps` | Up to 10 likely wrong results: `{"answer", "note", "tolerance"}`. A matching wrong answer shows its note. |

```json
{
  "type": "numeric",
  "question": {"en": "How many edges does a tree with 12 vertices have?"},
  "points": 1,
  "answer": 11,
  "tolerance": {"type": "strict"},
  "traps": [{"answer": 12, "note": {"en": "A tree has one edge fewer than vertices."}}]
}
```

## fill_in_the_blanks

A text with gaps. Each blank: `type` (`string`, `number` or `select`), `textBefore`, `textAfter`, `answer`, and

- `select`: `choices` (at least 2, including the answer);
- `string`: `mistakes`;
- `number`: `tolerance` and `traps`; `"/"` as the answer means "no value" in a table.

```json
{
  "type": "fill_in_the_blanks",
  "question": {"en": "Complete the sentence."},
  "points": 2,
  "blanks": [
    {"type": "select", "textBefore": {"en": "Dijkstra's algorithm uses a "}, "textAfter": "", "answer": {"en": "priority queue"}, "choices": [{"en": "stack"}, {"en": "priority queue"}]},
    {"type": "number", "textBefore": {"en": " and runs in O((V + E) log V) with a binary heap; for V = 4 that log is "}, "textAfter": ".", "answer": 2, "tolerance": {"type": "strict"}}
  ]
}
```

`layout` changes how the blanks are shown: `"ordered"` (default, a running text), `"unordered"` (answers in any order), or a table: `"tableN|00,01,11,10|0,1"` with `tableN: {"rows": 2, "columns": 4}` (column headings, then row headings).

## ordering

`items`: everything that can be dragged (distractors too); `correctOrder`: the right order. `layout`: `verticalNumbered` (default) or `horizontal`.

```json
{
  "type": "ordering",
  "question": {"en": "Order the steps of inserting into a heap."},
  "points": 2,
  "items": [{"en": "Put the key in the first free cell"}, {"en": "Compare with the parent"}, {"en": "Swap while smaller than the parent"}],
  "correctOrder": [{"en": "Put the key in the first free cell"}, {"en": "Compare with the parent"}, {"en": "Swap while smaller than the parent"}]
}
```

## matching

Drag words from a `bank` into slots. Each slot: `textBefore`, `textAfter`, `answer`. The bank holds the answers and some distractors. `layout`: `ordered` or `unordered`.

```json
{
  "type": "matching",
  "question": {"en": "Match each structure with its operation."},
  "points": 2,
  "slots": [
    {"textBefore": {"en": "Stack: "}, "textAfter": "", "answer": {"en": "push"}},
    {"textBefore": {"en": "Queue: "}, "textAfter": "", "answer": {"en": "enqueue"}}
  ],
  "bank": [{"en": "push"}, {"en": "enqueue"}, {"en": "rotate"}]
}
```

## image_hotspot

Drag labels onto places in a picture. `image`: the picture's address; `hotspots`: `{"x", "y", "answer"}` with x and y in percent of the picture; `bank`: the labels (answers plus distractors).

## code_completion

Fill the gaps in code. `language` (for highlighting), `template` with `[[0]]`, `[[1]]`, … where the blanks go, and `blanks` like in fill in the blanks.

```json
{
  "type": "code_completion",
  "question": {"en": "Complete binary search."},
  "points": 2,
  "language": "java",
  "template": "while (lo <= hi) {\n    int mid = [[0]];\n    if (a[mid] < x) lo = [[1]];\n    else hi = mid - 1;\n}",
  "blanks": [
    {"type": "string", "textBefore": "", "textAfter": "", "answer": "(lo + hi) / 2"},
    {"type": "string", "textBefore": "", "textAfter": "", "answer": "mid + 1"}
  ]
}
```

## group

Several questions about one scenario: the group's `question` and `content` are shown once, its `questions` under it. Parts can be any of the types above (not code, info, diagram, written, web or algorithm, and groups don't nest). A group is worth the sum of its parts, and its `vars` are shared by them.

## code

A problem from the Code page, solved inside the quiz. `problem`: its key (`"p-aps-balanced-brackets"`), or in an [AI import](../ai-import) `"@ref"` of a problem in the same file. `prefill: true` starts from the student's saved solution. `question` is optional text above the problem. Worth `points` × the share of tests passed. Needs a login.

```json
{"type": "code", "problem": "p-aps-balanced-brackets", "points": 5}
```

## info

Text for the questions after it, shown as **i**. No answer and no points: only `question` and `content`.

## Tasks

The self-graded tasks have pages of their own: [diagram, written and web](./tasks). So do [algorithms by hand](./algorithms).
