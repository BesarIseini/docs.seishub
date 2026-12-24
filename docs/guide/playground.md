# Playground

The **Playground** is for writing a program of your own, outside any problem or quiz. You can run it, visualize it or draw its class diagram. Open it with the **Playground** button on the Code page, or go to [seishub.dev/code.html#/play](https://seishub.dev/code.html#/play).

![The Playground with the binary search example](/img/playground.png)

## What you can do

- **Languages:** Java, Python, C++, C and Bash, the same versions as on [code problems](./code-problems#languages). **Python (AI)** is Python 3.8 with scikit-learn, pandas, python-constraint, pygad and `searching_framework`.
- **Run** runs the program once with what's in **Input for Run**. `Ctrl+Enter` runs it too.
- **Visualize** runs it with the [SeisCode helpers](../seiscode/) and opens the pictures under the editor (Java, Python and C++). For Python (AI) it draws the [search tree, the constraint problem or the model](../seiscode/seisaitrace) with nothing added to the code. There's no Check, because there are no tests.
- **Class diagram** draws the classes of a Java or Python program.
- **Copy without Seis lines** copies your code with every helper line removed, ready for Moodle.

Each language keeps its own code, saved **in this browser only**. Switching from Java to Python and back doesn't lose anything.

You can write code and open the examples without an account. To run anything, [log in with Discord](./account). Each run gets 5 seconds and 256 MB, and Java gets twice the time. Python (AI) gets 10 seconds and 512 MB.

## Examples

**Examples…** loads a short program that shows one feature, such as SeisViz pointers, a binary search with a shaded range, the course's algorithms with `simulate`, Fibonacci calls as a tree, O(n²) against O(n), a deadlock, a stream pipeline, counting with `grep`, `awk` and `uniq`, or an A* search with a wrong heuristic. If you have already written code in that language, you're asked before it is replaced.

The examples are the quickest way to see what the helpers draw. Load one, press **Visualize**, then change it.

## Share links

**Copy share link** copies a link that holds the program and its input. Whoever opens it sees exactly your code and can run it. Nothing is stored on SeisHub: the code is inside the link itself.

- Opening a share link puts your own code for that language aside. **Back to my code** brings it back, until you start editing the shared code.
- A long program makes a long link. If it is too long for one Discord message, you're told, and it's better to send it as a file.
- A link that was cut off when copied doesn't open, and the page says so.

## Present

The **⛶ Present** button at the top of a Visualize result shows the drawings full screen at a bigger size, for a projector or a shared screen. `Space` plays and pauses, the arrow keys step, and `Esc` ends. See [Stepping and playback](../seiscode/playback).
