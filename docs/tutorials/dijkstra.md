# Follow BFS, Dijkstra and Prim on your graph

Graph algorithms are easy to describe and hard to follow by hand: which vertex comes out of the queue next, and which distance improves. Here you'll give **your own graph** to the course's algorithms and watch each one step by step. No algorithm code is needed, just the graph.

This one is in Python, so it runs in the [Playground](../guide/playground) as it is. In Java, use a `Map<String, Map<String, Integer>>` or the course's `AdjacencyListGraph`.

## 1. The program

```python
graph = {
    "A": {"B": 4, "C": 1},
    "B": {"A": 4, "C": 2, "D": 5},
    "C": {"A": 1, "B": 2, "D": 8},
    "D": {"B": 5, "C": 8},
}
SeisViz.simulate(graph, "bfs", "A")
SeisViz.simulate(graph, "dijkstra", "A")
SeisViz.simulate(graph, "prim", "A")
```

A dict from each vertex to `{neighbour: weight}` is a weighted, undirected graph, the same as the course's adjacency list. Each `simulate` line runs one algorithm on a copy of it.

## 2. BFS

Press **Visualize** and open the **Simulate** tab. The first chip is `graph · bfs ("A")`:

- `A is visited and goes in the queue`, `Visit A`;
- `B is visited and goes in the queue`, `C is visited and goes in the queue`;
- `Visit B`, `D is visited and goes in the queue`, then `Visit C`, `Visit D`;
- `Order: A B C D`.

BFS ignores the weights: D is reached from B because B came out of the queue first. Visited vertices turn green in the graph, and the queue is drawn next to it.

## 3. Dijkstra

Pick `graph · dijkstra ("A")`. Watch the `distances` map change:

1. `Every distance starts at MAX_VALUE`, then `A is 0 away from itself`.
2. From A: `B: 4 through A is better than ∞` and `C: 1 through A is better than ∞`.
3. `The closest in the queue: C (1)`, not B. Then `B: 3 through C is better than 4`: going round through C is shorter than the direct edge.
4. From B: `D: 8 through B is better than 9`.

At the end the Output strip shows `A=0 B=3 C=1 D=8`.

![Dijkstra's last step: the distances, and the course's code](/img/tut-dijkstra.png)

Look closely at the steps: **B comes out of the queue twice**, and so does D. The course's `shortestPath` adds a vertex again each time its distance improves, and doesn't skip it when it comes out a second time. The second time, nothing improves (`C: 5 isn't better than 1`), so the result is still right. It's only extra work, and you only notice it when you see every step. Adding `if (explored.contains(current)) continue;` after `poll()` would skip it.

## 4. Prim

Pick `graph · prim ("A")`:

- `The lightest edge A-C (1): C is included`, then `C-B (2)`, then `B-D (5)`;
- `A-B (4): B is already included` and `C-D (8): D is already included` are skipped;
- `The spanning tree: 3 edges, weight 8`.

Dijkstra and Prim both pick "the closest next", but they measure different things. Dijkstra uses the distance **from A**. Prim uses the weight of **one edge** to the tree. On this graph both reach D through B, but D ends up 8 away from A, while the tree only pays 5 for the edge to D.

## Try next

- Add `SeisViz.simulate(graph, "kruskal")` and compare its edges with Prim's.
- Change the weight of B–C to 10 and see how Dijkstra's answer for B changes.
- For a directed graph without cycles (only edges one way), try `"topological-sort"`. For the fewest edges between two vertices, try `"shortest-path", "A", "D"`.
- With your own BFS code, use `SeisViz.visit(v)` and `SeisViz.emit(v)` in it and compare your order with the course's.
