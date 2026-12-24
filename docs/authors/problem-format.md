# Code problem format

A code problem is a task, tests and a reference solution. The student writes a **complete program** that reads standard input and prints to standard output; each test gives it an input and compares what it prints.

## Example

```json
{
  "courseId": "APS",
  "topicId": "sorting",
  "difficulty": "easy",
  "title": {"en": "Pairs with a given sum"},
  "statementFormat": "markdown",
  "statement": {"en": "Count the pairs of positions `i < j` with `a[i] + a[j] = k`.\n\n### Input\n- the first line: `n` and `k`\n- the second line: `n` integers\n\n### Output\nThe number of pairs."},
  "languages": ["en"],
  "defaultLanguage": "en",
  "allowed": ["c", "cpp", "java", "python"],
  "starter": {"c": "#include <stdio.h>\n\nint main() {\n    \n    return 0;\n}\n"},
  "timeLimitMs": 1000,
  "memoryLimitMb": 128,
  "tests": [
    {"input": "4 5\n1 4 2 3\n", "output": "2\n", "hidden": false},
    {"input": "3 2\n1 1 1\n", "output": "3\n", "hidden": true},
    {"input": "1 7\n7\n", "output": "0\n", "hidden": true}
  ],
  "solution": {"language": "python", "code": "n, k = map(int, input().split())\na = list(map(int, input().split()))\nprint(sum(1 for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == k))\n"}
}
```

## Fields

| Field | |
|---|---|
| `courseId`, `topicId` | The course and topic; the Code page groups problems by topic. |
| `difficulty` | `easy`, `medium` or `hard`. |
| `title`, `statement` | Per language. With `"statementFormat": "markdown"`, the statement is Markdown (`###` headings, lists, code, tables; no HTML). Otherwise plain text with simple formatting tags. |
| `allowed` | The languages a solution may use: `c`, `cpp`, `java`, `python`, `r`, `bash`. |
| `starter` | Optional starting code per language. |
| `timeLimitMs` | 200 to 10 000 ms (default 2000). Java and Bash get twice this, Python and R three times. |
| `memoryLimitMb` | 16 to 512 MB (default 256). |
| `tests` | 1 to 30 tests (below). |
| `files` | Text files that are there in every test (below). Students see them. |
| `generators` | Up to 5 programs that write big test inputs (below). |
| `solution` | The author's solution, in an allowed language. It must pass every test, and is never sent to students. |

Imported problems also have a `key` (`p-…`, stable: importing again updates the problem), `revision` and `date`.

## Tests

```json
{"input": "4 5\n1 4 2 3\n", "output": "2\n", "hidden": false}
```

- Spaces at the end of lines and empty lines at the end of the output don't matter.
- At least one test must be visible: visible tests are shown under the statement as examples, so don't repeat them in the statement.
- Hidden tests are run on Check, but students only see whether they passed.
- Up to about 1 MB per test and 5 MB for all tests together.

Write at least 5 tests that cover the edge cases: the smallest input, equal values, negatives, the largest size.

## Files, arguments and scripts

A problem can have files that every run finds in its folder:

```json
"files": [{"name": "data/students.txt", "content": "211001 John 8\n211002 Jane 9\n"}]
```

A test can have more around its input. Everything here is optional, and works in every language except R problems with checks:

```json
{
  "input": "",
  "setup": "mkdir source\necho a > source/file1.csv\necho b > source/notes.csv\nchmod o-r source/file1.csv",
  "args": "source 'my folder'",
  "files": [{"name": "limits.txt", "content": "10\n", "mode": "640"}],
  "after": "cat statistics.txt; ls copied",
  "output": "copied: 1\nnotes.csv\n",
  "exitCode": 0,
  "outputFiles": [{"name": "copied/notes.csv", "content": "b\n"}],
  "hidden": false
}
```

| Field | |
|---|---|
| `files` | Files only this test has. One with the name of a problem file replaces it. `mode` sets permissions (default 644). |
| `setup` | Bash that runs first, in the program's folder. What it prints is ignored. If it ends with an error, the problem isn't accepted. |
| `args` | Command-line arguments. Quotes work as in a shell; variables and `*` aren't expanded. |
| `after` | Bash that runs after the program. What it prints is added to the program's output. |
| `exitCode` | The exit code the program must end with. Without it: 0, and for Bash any. |
| `outputFiles` | Files the program must make, compared like the output. |

- They run in this order: files, `setup`, the program, `after`.
- With an `exitCode` or `outputFiles`, `output` may be `""`; then what the program prints isn't compared.
- Names are relative (`source/a.txt`), with letters, digits, spaces and `. _ -`. At most 20 files per problem and per test, 1 MB each, 10 output files, 20 000 characters per script. They count towards the 5 MB of all tests. Text only.
- Students see all of this for visible tests and none of it for hidden ones. The problem's own `files` are always visible.

In the creator these are under **Files, arguments and scripts** in each test, and **Fill expected outputs from my solution** fills in the output files too.

## Bash problems

Use `"allowed": ["bash"]` on its own. The script runs in an empty folder with the test's files; it is `../script.sh` there, so `ls` doesn't show it. Compare with `after` commands whose output is always the same: `ls`, `cat`, `stat -c %a file`, `find . | sort`; not dates, sizes on disk or process ids. What students can use is on [Shell scripts](../guide/shell).

```json
{
  "courseId": "APS", "difficulty": "easy", "title": {"en": "Only the owner and the group"},
  "statement": {"en": "Change the permissions of notes.txt so that only the owner and the group can read it, and nobody can write or run it."},
  "allowed": ["bash"], "timeLimitMs": 1000, "memoryLimitMb": 64,
  "tests": [
    {"input": "", "setup": "touch notes.txt", "after": "stat -c %a notes.txt", "output": "440\n", "hidden": false},
    {"input": "", "setup": "touch notes.txt; chmod 777 notes.txt", "after": "stat -c %a notes.txt", "output": "440\n", "hidden": true}
  ],
  "solution": {"language": "bash", "code": "chmod 440 notes.txt\n"}
}
```

## Generated tests

For inputs too large for a JSON file (e.g. n = 1 000 000, to separate O(n log n) from O(n²)), a **generator** writes the input:

```json
"generators": [{"language": "python", "code": "import random\nn, seed = map(int, input().split())\nrandom.seed(seed)\nprint(n)\nprint(*[random.randint(-10**9, 10**9) for _ in range(n)])\n"}],
"tests": [
  {"input": "5\n1 2 3 4 5\n", "output": "5 4 3 2 1\n", "hidden": false},
  {"generator": 0, "args": "1000000 5"}
]
```

The generator gets `args` on standard input and prints the test's input; the expected output is whatever the reference solution prints for it. Generated tests are always hidden. Up to 10 generated tests, each up to about 16 MB.

## R problems with checks

For statistics courses an R problem can be graded by **checks** on the variables the student's code makes, instead of tests. Then `allowed` is `["r"]` and there are no `tests`:

```json
"checks": [
  {"same": "m", "message": {"en": "m is the mean of x"}},
  {"expect": "length(s) == 500", "message": {"en": "s has 500 values"}},
  {"plots": 1, "message": {"en": "draws a histogram"}}
]
```

- `same`: an R expression (`m`, `fit$p.value`) that must equal the solution's, up to `tolerance` (relative, default 1e-6).
- `expect`: an R condition that must be TRUE; `.ref$name` is the solution's variable. Students don't see the expression.
- `plots`: the code draws at least this many plots.

Give the data in `starter` (`{"r": "x <- c(...)"}`) or in a hidden `setup`. Random numbers are the same for the student and the solution (`seed`, default 2026). Name every variable the checks use in the statement ("store the mean in `m`"). Only base R, `stats`, `stats4` and `BSDA` are available.

## AI and machine learning problems

`"environment": "ml"` runs the problem in a second Python with the libraries of the AI course. It needs `"allowed": ["python"]` on its own.

| Library | Version |
|---|---|
| Python | 3.8 (no `match`, no `int \| None`) |
| numpy, scipy, pandas | 1.24.4, 1.10.1, 2.0.3 |
| scikit-learn | 1.3.2 |
| matplotlib | 3.7.5 |
| python-constraint | 1.4.0 |
| pygad | 3.2.0 |
| `searching_framework` | SeisHub's own module with the same names and behaviour as the course's |

```json
"allowed": ["python"], "environment": "ml", "timeLimitMs": 1000, "memoryLimitMb": 256
```

- Set `random_state` everywhere, and round what you print, so the output is always the same.
- These programs get five times the time limit, because importing scikit-learn alone takes a second or two.
- Give data as a [file of the problem](#files-arguments-and-scripts) or write it into the code.
- **Visualize** draws searches, constraint problems, models and genetic algorithms with nothing added to the code: see [SeisAITrace](../seiscode/seisaitrace). SeisViz, SeisTrace and SeisTime don't work in these programs.
