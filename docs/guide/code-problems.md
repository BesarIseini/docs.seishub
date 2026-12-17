# Code problems

Code problems work like CodeRunner on Moodle: you write a **whole program** that reads from standard input and prints to standard output, and it is checked against tests. Find them on the **Code** page, under each course topic, and inside some quizzes.

Running code needs a [login](./account).

## Writing and running

- Pick a language from the ones the problem allows. Some problems give **starter code**.
- **Run** runs your program once with the input in **Input for Run**. The **Example** buttons put an example's input there.
- **Check** runs every test, the hidden ones included, and shows a Moodle-style table: green for passed, red for failed.
- For a visible test you see the input, the expected output and yours. For a **hidden test** you only learn whether it passed.

![Check results: the visible test passed, three hidden tests got a wrong answer](/img/check-failed.png)

A problem is **Solved** when all tests pass. The Code page shows what you solved and what you started.

## The editor

Every code editor on SeisHub (problems, quiz questions, the [Playground](./playground), the [R console](./r)) has **line numbers**, with your current line's number in bold. Line numbers in compile errors and Visualize's **line N** buttons point at these. Long lines scroll sideways instead of wrapping, so each number stays on its line. Drag the bottom right corner to make the editor taller.

| Key | What it does |
|---|---|
| `Enter` | a new line with the same indent, one level more after `{`, `(`, `[` or a Python `:`. Between `{` and `}` the `}` goes on a line of its own. |
| `Tab` | 4 spaces; with several lines selected, indents them all |
| `Shift+Tab` | outdents the current or selected lines |
| `Backspace` | in the spaces at the start of a line: back one indent level |
| `Ctrl+Z` | undoes any of these, like typing |
| `Esc`, then `Tab` | leaves the editor (for the keyboard) |

## Languages

| Language | Version | Time |
|---|---|---|
| C | C17 (gcc) | the problem's limit |
| C++ | C++17 (g++) | the problem's limit |
| Java | Java 21 | twice the limit |
| Python | Python 3 | three times the limit |
| R | R 4.5 with stats4 and BSDA | three times the limit |

Each problem shows its limits ("1000 ms and 128 MB per test, 6 tests, 4 of them hidden").

### Java

The public class can have **any name**, not only `Main`. A few things are fixed so the code compiles here, and you get a note about each:

- a `package` line is removed;
- an `import` of a class that isn't part of Java is removed (that class has to be in your file);
- `public` is removed from classes other than the one with `main`.

**Moodle doesn't do this for you.** Make the same changes yourself before you hand in.

## Test results

| Result | Meaning |
|---|---|
| Passed | The output matches. Spaces at the end of lines and empty lines at the end don't matter. |
| Wrong answer | The output is different. |
| Crashed | The program stopped with an error or a non-zero exit code. |
| Too slow | Over the time limit. |
| Too much memory | Over the memory limit. |
| Too much output | It printed far more than expected. |

Some problems have **generated tests**: large inputs made by a program, often to separate an O(n log n) solution from an O(n²) one.

## Code questions in quizzes

A quiz can contain code problems from the Code page. Your points are the **share of tests passed**, and passing all of them also marks the problem solved on the Code page. Code is checked when you submit the quiz; change it after a check and it is checked again.

## Seeing what your code does

**Visualize** and **Class diagram** draw what your program does and how it's built. See the [SeisCode helpers](../seiscode/).

To try something that isn't a problem, such as a snippet from the lecture or your own data structure, use the [Playground](./playground).

## Limits on running

Only a few programs run at the same time. If many people are running code, you're asked to try again in a moment, and many runs in a short time make you wait a minute. Your previous program must finish before you start the next.
