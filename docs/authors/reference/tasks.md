# Tasks reference

Three question types are **tasks**: bigger exercises where the student checks part of the result themselves. None of them can be inside a group, and each is worth the sum of its parts (its own `points` is ignored).

## diagram

Draw a UML diagram in draw.io or on paper, then compare it with the model solution and tick the checklist. Items with a `check` are pre-ticked when the student uploads a `.drawio` file.

| Field | |
|---|---|
| `kind` | `use_case`, `class`, `activity`, `state`, `sequence`, `collaboration` or `implementation`. |
| `solution` | `{"xml": "<mxfile …>", "page": 0}`: the model diagram as draw.io XML (the `.drawio` file's text); `page` by name or number. |
| `checklist` | 1–60 items: `{"text", "points", "check"}`. |

A `check` is one of:

| Check | Finds |
|---|---|
| `{"element": "class", "names": ["Order", "Narachka"]}` | An element of this kind with one of these names. Kinds: `actor`, `use_case`, `class`, `state`, `activity`, `decision`, `object`, `node`, `component`, `start`, `end`, `any`. Without `names`: any element of that kind. |
| `{"link": {"from": ["Customer"], "to": ["Order"], "type": "association", "fromMult": ["1"], "toMult": ["*", "0..*"], "label": ["places"]}}` | A line between two elements. `type`: `association`, `include`, `extend`, `generalization`, `aggregation`, `composition`, `dependency`, `realization`, `flow`. For directed types, `from` is the child (generalization), the base (include), the extension (extend), the whole (aggregation, composition) or the source (flow). |
| `{"text": ["+getTotal()", "getTotal"]}` | Some text anywhere (an attribute, a method, a guard, a message). |
| `{"only": ["class"]}` | Nothing extra: every element of these kinds is one the checklist names somewhere. |

Names are compared loosely: case, spaces and small typos don't matter.

```json
{
  "type": "diagram",
  "question": {"en": "Draw the class diagram: a Customer places many Orders; an Order has one or more Items."},
  "kind": "class",
  "solution": {"xml": "<mxfile>…</mxfile>"},
  "checklist": [
    {"text": {"en": "Classes Customer, Order and Item"}, "points": 1, "check": {"element": "class", "names": ["Customer"]}},
    {"text": {"en": "Customer 1 — * Order"}, "points": 1, "check": {"link": {"from": ["Customer"], "to": ["Order"], "fromMult": ["1"], "toMult": ["*", "0..*"]}}},
    {"text": {"en": "Order ◆— 1..* Item (composition)"}, "points": 1, "check": {"link": {"from": ["Order"], "to": ["Item"], "type": "composition"}}}
  ]
}
```

## written

A task solved on paper, such as a derivation or a test done by hand. The student types the final numbers (checked automatically), then opens the solution and ticks the rubric.

| Field | |
|---|---|
| `answers` | Up to 12: `{"label", "answer", "tolerance", "points", "traps"}`, like a [numeric](./questions#numeric) question each. Optional. |
| `solution` | The model solution: a list of [content blocks](./content), usually text with math, step by step. |
| `rubric` | 1–30 items: `{"text", "points"}`, what a full solution has. |
| `r` | `{"starter": "x <- c(…)"}` adds an **R panel**: an editor with Run and Copy as exam answer. Put the model R code in `solution` as an R code block. |

```json
{
  "type": "written",
  "question": {"en": "Test H₀: μ = 70 against H₁: μ > 70 at α = 0.05 for the sample below."},
  "vars": {"x": "round(rnorm(16, 72, 4))"},
  "content": [{"type": "text", "text": {"en": "x = {=x}"}}],
  "answers": [
    {"label": {"en": "the test statistic t"}, "answer": "=(mean(x) - 70) / (sd(x) / 4)", "tolerance": {"type": "absolute", "value": 0.01}, "points": 2}
  ],
  "solution": [{"type": "text", "text": {"en": "$t = \\frac{\\bar x - 70}{s / \\sqrt{16}} = {=(mean(x) - 70) / (sd(x) / 4)#3}$"}}],
  "rubric": [
    {"text": {"en": "States H₀ and H₁"}, "points": 1},
    {"text": {"en": "Compares with t₀.₀₅,₁₅ = 1.753 and concludes"}, "points": 1}
  ]
}
```

## web

Write a web page (one HTML file with its CSS and JavaScript). **Preview** shows it in a sandbox; **Check** runs the tests in the student's browser, using the page like a person would.

| Field | |
|---|---|
| `starter` | The code the editor starts with (default: an empty HTML page). |
| `solution` | The model page. It must pass every test (checked on import). |
| `tests` | 1–40: `{"name", "points", "steps", "entries"}`. |
| `fetch` | Up to 10 fake answers for the page's `fetch()` calls: `{"url", "json"}` or `{"url", "text"}`, optional `status`. Other addresses fail as if offline, so tests don't depend on a live API. |
| `rubric` | Up to 20 `{"text", "points"}` for what tests can't judge, such as how it looks. |

### Finding elements

Exam statements don't fix ids, so elements are found the way a person reads the page:

- a **field** by its label's text (or its placeholder), a **button** by its text: `"Add"`, or alternatives `["Add", "Додади"]`;
- `{"index": 2}`: the third field (or button) when no text fits;
- `{"selector": "#total"}`: a CSS selector, for the rare case text can't work;
- `{"text": "Delete", "entry": -1}`: inside the last entry the page added.

**Entries** are what the page adds after clicks (table rows, list items, cards), numbered in the order they appeared: 0 is the first and −1 the last.

### Steps

| Step | Does |
|---|---|
| `{"fill": "Name", "value": "John"}` | Types into a field. |
| `{"select": "City", "value": ["Skopje", "Скопје"]}` | Picks a dropdown option by its text or value. |
| `{"check": "Student"}` | Clicks a radio button or checkbox by its label. |
| `{"click": "Add"}` | Clicks a button, a link or anything clickable. |
| `{"wait": 500}` | Waits (ms, at most 5000), e.g. for the page's timer. |
| `{"random": [0.1, 0.7]}` | The next values `Math.random()` returns, so random pages can be tested. |
| `{"expect": …}` | Checks something (below). |

### Checks

| Check | Passes when |
|---|---|
| `{"message": true, "text": "added"}` | The last click showed a message (alert, confirm or new text), containing the text. |
| `{"added": 1}` | The last click added this many entries. |
| `{"entries": 3}` | This many entries are on the page. |
| `{"entry": -1, "contains": ["John"], "notContains": [], "color": "green", "border": true, "removed": false, "under": "Students"}` | One entry has this text, background colour (`red`, `orange`, `yellow`, `green`, `blue`, `purple`, `pink`, `gray`, `white`, `black`, `none`), border, is removed, or sits under this heading. |
| `{"button": "Add", "present": true, "disabled": false}` | A button is shown and enabled. |
| `{"field": "Name", "value": ""}` | A field's value ("" = empty). |
| `{"counter": "Available:", "equals": 2}` | The number shown after a text. |
| `{"text": "Total", "present": true}` | Text anywhere on the page. |
| `{"visible": "Details", "equals": false}` | An element is hidden. |
| `{"order": ["John", "Bojan", "Cvetan"]}` | These texts appear in this order. |
| `{"animation": true}` | Something was animated since the last click (anime.js, `element.animate()`, CSS); `"running"`: still running. |
| `{"chart": {"type": "bar", "x": ["A", "B"], "y": [3, 5]}}` | A Plotly chart has a trace of this kind with these values (`labels`/`values` for pie; `ordered: false` for any order; `tolerance` relative). |

```json
{
  "name": {"en": "Adding a student adds a row"},
  "points": 2,
  "steps": [
    {"fill": "Name", "value": "John"},
    {"fill": "Index", "value": "221001"},
    {"click": "Add"},
    {"expect": {"added": 1}},
    {"expect": {"entry": -1, "contains": ["John", "221001"]}},
    {"expect": {"field": "Name", "value": ""}}
  ]
}
```
