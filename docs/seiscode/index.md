# SeisCode helpers

The SeisCode helpers show what your program does. You add a few lines to your code on a code problem, press **Visualize**, and SeisHub draws it.

| Helper | What it shows | Java | Python | C++ |
|---|---|:-:|:-:|:-:|
| [SeisViz](./seisviz) | Snapshots of your variables and data structures, with `curr`/`prev` pointed at, ranges, visited nodes and checks | ✓ | ✓ | ✓ |
| [Simulate](./simulate) | The course's algorithms (sorts, lists, stacks, heaps, hash tables, trees, graphs) step by step on your data | ✓ | ✓ | ✓ |
| [Steps](./steps) | Every line your program runs, with the variables | | ✓ | |
| [SeisTrace](./seistrace) | Every call of a function, as a tree (recursion) | ✓ | ✓ | ✓ |
| [SeisTime](./seistime) | How the running time grows with n: O(n), O(n²)… | ✓ | ✓ | |
| [SeisThreads](./seisthreads) | Threads, semaphores, locks, queues and pools on a timeline | ✓ | ✓ | |
| [SeisStreams](./seisstreams) | What each step of a stream pipeline does, groups and Optional included | ✓ | | |
| [Exceptions](./exceptions) | Every exception: where it was thrown, the methods it left and the catch that caught it | ✓ | ✓ | |
| [SeisAITrace](./seisaitrace) | AI programs: search trees, constraint problems, decision trees, genetic algorithms | | ✓ | |
| [Class diagram](./class-diagram) | A UML class diagram of your code, with the design patterns it looks like | ✓ | ✓ | |

For worked examples, see the [tutorials](../tutorials/). To try the helpers outside a problem, use the [Playground](../guide/playground): its **Examples…** menu has a program for each one.

## How it works

1. Write your solution as usual.
2. Add helper calls where you want to see something, e.g. `SeisViz.show(list);`. Threads, streams and exceptions need nothing added.
3. Press **Visualize**. Your program runs once with the input in the box, and the results open in tabs: Snapshots, Simulate, Steps, Calls, Timing, Threads, Streams and Exceptions. You only see the tabs your program used. How to step through them, see your code beside the drawing and save pictures is in [Stepping and playback](./playback).

Your printed output is shown next to each step. What was printed after the current step is greyed out. Under it, the [Input panel](../guide/code-problems#what-your-program-read) shows which part of the input your program read.

Nothing needs importing: the helpers exist only on SeisHub. **Run** and **Check** ignore them, so they never change your points.

## Before you hand in on Moodle

Moodle doesn't know the Seis helpers: code that calls them won't compile there. Use **Copy without Seis lines**, which copies your code with every helper line removed:

- `SeisViz.show(...)`, `SeisTime.tick()` and the other calls disappear;
- `@SeisTrace` is removed, and a whole `@SeisTime` method is left out;
- in C++, the `SEIS_FIELDS(...)` and `SEIS_TRACE(...)` lines are removed too;
- a helper call that was the whole body of an `if` or a loop becomes an empty statement, so your program still means the same.

## Errors

If your program doesn't compile or crashes, the error points to the lines of **your own code**, not to anything the helpers added.

## Limits

Each Visualize run keeps at most 300 snapshots (1500 objects in each), 50 `simulate` calls (500 steps each), 1000 steps, 2000 calls, 4000 thread events and 3000 stream elements. After a limit the program keeps running without recording more, and the tab says so.
