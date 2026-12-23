# Shell scripts

Some problems ask for a **Bash** script, like the labs of Operating Systems. You write the script, press **Check**, and it runs against tests like any other [code problem](./code-problems).

## What a test does

A shell test is more than an input and an output. The examples under the task show all of it:

![A task whose first example makes a folder, passes it as an argument, and prints a file afterwards](/img/shell-task.png)

| Part | |
|---|---|
| **Before the program** | Commands that make the folders and files your script works on, and set their permissions. |
| **Arguments** | What your script gets as `$1`, `$2`… |
| **Input** | What it can read with `read`, `grep`, `awk`… from standard input. |
| **After the program** | Commands that look at what your script made. What they print is added to your output. |
| **Exit code** | Shown only when the test wants a certain one, e.g. `exit 1` after a usage message. |
| **File** | Under Output: a file your script has to make, with this content. |

A test only has the parts it needs. Many are just an input and an output.

## Where your script runs

- Every run starts in an **empty folder** with only the test's files in it. Nothing is left over from the run before.
- The script itself is one folder up, so `ls` and `find .` don't list it. `$0` is `../script.sh`, and a script can call itself with `"$0"`.
- It runs with `bash`, whatever its first line says. A single command, without `#!/bin/bash`, is fine too.
- You are the user `student`, without root. There's no network.
- The exit code only counts when a test asks for it. A script that ends with a `grep` that found nothing still passes.
- `sort` uses the same order as FINKI's Moodle (English): punctuation, then digits, then letters with `a` before `B`. For plain character order write `LC_ALL=C sort`.
- Scripts get **twice** the problem's time limit. Each `grep`, `awk` or `cut` is a new process, so a loop that starts a few of them for every line of a big file is slow. One `awk` over the whole file isn't.

## Tools

The usual ones are there: `grep`, `sed`, `awk` (gawk), `sort`, `uniq`, `cut`, `tr`, `wc`, `head`, `tail`, `find`, `xargs`, `stat`, `diff`, `bc`, `ps`, `file`, `column`, `tree`. Docker, editors and `man` aren't.

## Trying things out

**Run** (under **Try your own input**) uses the files and commands of the example you picked last. The **Arguments** box starts with that example's arguments, and you can change them. Quotes work (`"my folder" 5`); variables and `*` are passed on as they are.

In the [Playground](./playground), choose **Bash**. The folder starts empty there, so make the files you need at the top of the script. To try arguments, start with `set -- source 5`.

## When a test fails

Errors such as `command not found` don't stop a script, so read **Error output** even when it printed something. The most common ones are explained under the test:

| Message | Usually |
|---|---|
| `x: command not found` | spaces around `=`: write `x=5` |
| `integer expression expected` | `-gt` or `-eq` got text or nothing |
| `too many arguments`, `unary operator expected` | a variable without quotes: write `"$x"` |
| ``[: missing `]'`` | no space before `]` |
| `syntax error: unexpected end of file` | an `if` without `fi`, or a loop without `done` |

See also [Test results](./code-problems#when-a-test-fails).
