# Algorithms by hand

A graph to search, a game tree or a constraint problem. **You write only the task.** The drawing, the right answers, the points and the step-by-step solution are computed from it, so they can't disagree.

```json
{
  "type": "algorithm",
  "question": {"en": "Run A* from S to G."},
  "points": 6,
  "task": {
    "engine": "search", "algorithm": "astar", "start": "S", "goals": ["G"],
    "nodes": [{"id": "S", "h": 7}, {"id": "A", "h": 6}, {"id": "B", "h": 4}, {"id": "G", "h": 0}],
    "edges": [{"from": "S", "to": "A", "cost": 1}, {"from": "S", "to": "B", "cost": 4}, {"from": "A", "to": "B", "cost": 2}, {"from": "B", "to": "G", "cost": 5}],
    "asks": ["expanded", "path", "cost"]
  }
}
```

The points are shared equally between the things in `asks`. The question can't be inside a group. In the creator it is **Algorithm by hand**, with the answers shown under the fields while you type.

## Search

| Field | What it is |
|---|---|
| `algorithm` | `bfs`, `dfs`, `dls` (depth-limited), `ids` (iterative deepening), `ucs`, `greedy`, `astar` |
| `nodes` | 2–26 nodes: `id`, and `h` for greedy and A*. `x` and `y` (0–100) place them by hand; leave both out for an automatic layout. |
| `edges` | `from`, `to`, `cost` (needed for UCS and A*). Both ways, unless `"oneWay": true`. |
| `start`, `goals` | One start, one or more goals |
| `limit` | `dls`: the deepest level; the start is level 0 |
| `asks` | `expanded` (the order in which nodes are taken out), `path`, `cost`, `overestimates` (nodes where h isn't admissible) |

Books and courses break ties differently. The student sees the rules that hold:

| Field | Default | Other choice |
|---|---|---|
| `search` | `graph`: a node is taken out once | `tree`: nothing is remembered, so a node can come up again on another way to it. FINKI's midterms ask for this. Not for `dls` and `ids`; use one-way edges, or the search can go in circles. |
| `ties` | `alphabetical`: neighbours and equal values by name | `listed`: as the edges are listed, and first come first served |
| `dfs` | `first`: the first neighbour is visited first | `last`: a stack filled in order, as in FINKI's `searching_framework` |
| `goalTest` (BFS) | `expanded`: the goal is noticed when it's taken out of the queue | `generated`: as soon as it's reached |

In a graph search, a node that was taken out is never taken out again. With a heuristic that isn't consistent, A* can therefore miss the cheapest path; the solution then says so.

## Game tree

![A game tree with the branches that alpha-beta cuts](/img/algorithm-game.png)

```json
{"engine": "game", "tree": [[3, 12, 8], [2, 4, 6], [14, 5, 2]], "asks": ["value", "move", "pruned"]}
```

`tree` is lists inside lists; the numbers are the leaves. `root` is `max` (default) or `min`. `asks`: `value`, `move` (the best first move; every equally good one counts), `values` (of every inner node), `pruned` (what alpha-beta never looks at, from left to right). It cuts at α ≥ β; with `"strict": true` only at α > β.

## Constraints

```json
{
  "engine": "csp",
  "variables": [{"id": "A", "domain": ["red", "green"]}, {"id": "B", "domain": ["red", "green", "blue"]}, {"id": "C", "domain": ["red", "green", "blue"]}],
  "constraints": ["A != B", "B != C"],
  "assigned": {"A": "red"},
  "method": "forward",
  "asks": ["domains", "next"]
}
```

| Field | What it is |
|---|---|
| `constraints` | As on paper: `A != B`, `X < Y + 2`, `\|Q1 - Q2\| != 1`, `A = red`, `all_different(A, B, C)`. For values like `X1` (runway X, slot 1): `number(A1) < number(A2)`, `name(A4) = Z` |
| `assigned` | Values already given |
| `method` | `unary` (only conditions on one variable), `forward` (forward checking from the given values), `ac3`, or `none` |
| `mrvTies` | Equal in MRV: `degree` (default: more constraints first), or `alphabetical` (only the first by name is right) |
| `asks` | `domains` (what is left after the method), `next` (the next variable by MRV), `order` (its values, least constraining first), `solution` (any that works is accepted) |

## Random numbers

With [`vars`](../randomised), `h`, `cost` and the leaves of a tree can be formulas, so every attempt gets another task:

```json
"vars": {"a": {"from": 1, "to": 9}, "b": {"from": 1, "to": 9}},
"task": {"engine": "game", "tree": [["=a", 5], [2, "=b"]], "asks": ["value"]}
```

The checks draw the numbers many times and report a task that can't be answered for some of them. Use `where` to rule those out.
