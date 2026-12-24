# SeisAITrace

For AI programs in Python: **Visualize** draws the search tree, the values tried for a constraint problem, the trained decision tree, or the fitness of a genetic algorithm. **Nothing is added to the code.** The program runs as it is, and the libraries are watched while it does.

It works on problems that use the [AI libraries](../authors/problem-format#ai-and-machine-learning-problems) and in the [Playground](../guide/playground): choose **Python (AI)** there. The examples on this page are in its **Examples…** menu.

| Library | What you see |
|---|---|
| `searching_framework` | The search tree step by step, what is waiting, and `g`, `h` and `f` of each node |
| `python-constraint` | Every set of values tried, and the constraint that rejected it |
| scikit-learn | The decision tree, the classes, feature importances, a neural network's loss |
| `pygad` | The best and the average fitness of each generation |

If a program uses several of these, each gets its own tab. If it runs several searches or trains several models, you pick one in the chips. The first ten of a kind are drawn.

## Searches

![An A* search with a heuristic that overestimates](/img/seisaitrace-search.png)

Each step takes one node out of the queue. The caption says what happened to it: it was expanded, it was the goal, or its state had already been expanded and it was skipped.

- **Thick outline**: the node taken out now. **Dashed**: waiting. **Grey**: taken out before.
- On the last step the path is blue and the goal is green.
- **Waiting** lists the queue, with the next node first. This is the quickest way to see how BFS, DFS and A* differ.
- **Path** opens a table with every state on the path, its `g` and `h`, and what was really left to the goal.

Iterative deepening starts again at every limit, so only the tree of the current round is drawn.

### What it points out

| Hint | Why it matters |
|---|---|
| A state can't be stored in a set | Lists, sets and dictionaries in a state give `unhashable type`. Use tuples. |
| Two states can't be compared with `<` | Happens in a priority queue when two nodes cost the same. |
| The start has no moves | `successor` returned nothing for the first state. |
| Every reachable state was tried | No solution: `goal_test`, the goal, or a missing move. |
| The search goes in circles | Many nodes, few different states: use the graph version. |
| Some moves change nothing | They only make the tree bigger. |
| The heuristic isn't admissible | `h` is bigger than what is really left, with the state where it is. |
| The heuristic isn't consistent | It drops by more than a step costs. |
| This isn't the cheapest path | With the cost of the cheapest one. |

The last three are for A* and recursive best-first search (the last one also for uniform cost search). A wrong heuristic often shows on a state **beside** the path that was found, so after the program ends up to 4,000 states are walked again to find the real distances. No hint doesn't prove that a heuristic is admissible, if there are more states than that.

## Constraint problems

![A timetable: the value small was rejected by not_small](/img/seisaitrace-constraints.png)

Each step is one set of values the solver tried. Blue is the value chosen, red are the variables of the constraint that said no, and the line of that constraint is marked in the code. The table above counts how often each constraint was checked and how often it rejected.

- A constraint that **rejected everything** is usually a function without `return`: it gives `None`, which counts as False.
- A constraint that **never rejected** anything may be on the wrong variables, or not needed.

The solver prepares the problem first (constraints on one variable shrink its values), and those checks are counted too. `MinConflictsSolver` changes values at random, so its tries don't build on each other.

## Models

![A decision tree, with a hint that test rows were in the training rows](/img/seisaitrace-tree.png)

After `fit`, a decision tree is drawn with the test in each node, the training rows per class, and the answer in the leaves. If you used an `OrdinalEncoder`, the tests show your own values (`weather = sunny`) instead of `x[0] ≤ 1.5`. Other models show their parameters, classes, feature importances (if they have them), and an `MLPClassifier` its loss.

- **Test rows the model has seen.** If some predicted rows are also training rows, the accuracy on them is too good. Predicting the whole training set on purpose isn't reported.
- **One class for everything**, or a training set that is almost all one class.
- **No `random_state`** on a model that uses chance.
- **Training stopped** at `max_iter` while the loss was still changing.

## Genetic algorithms

The chart shows the best and the average fitness of each generation. You're told if nothing better was found for a long time, if it never got better than the starting population, or if the best solution was lost again.

## Limits

- Visualize gets at least 10 seconds. The Playground also gives 10 seconds, and 512 MB.
- The first 250 steps and 300 nodes of a search are drawn, and the first 300 tries of a constraint problem. The counts are always for the whole run.
- A search that never ends is drawn too, up to the limit.
- [SeisViz](./seisviz), Steps and SeisTrace aren't available in these programs, because they run on Python 3.8.
- In quizzes, Visualize is in Learning and Practice only, as for every code question.
