# Simulate

`SeisViz.simulate(data, "algorithm", ...)` runs **the course's own algorithm** on your data, step by step: the same merge sort, AVL rotation or Dijkstra as in the lectures, with the course's Java code beside the picture and the running line marked. Use it to check your understanding against the reference, or to see what the algorithm does to *your* input before you write it yourself.

::: code-group

```java [Java]
Integer[] a = {38, 27, 43, 3, 9, 82, 10};
SeisViz.simulate(a, "merge-sort");
SeisViz.simulate(bst, "insert", 5);
SeisViz.simulate(graph, "dijkstra", "A");
```

```python [Python]
a = [38, 27, 43, 3, 9, 82, 10]
SeisViz.simulate(a, "merge-sort")
SeisViz.simulate(bst, "insert", 5)
SeisViz.simulate(graph, "dijkstra", "A")
```

```cpp [C++]
vector<int> a = {38, 27, 43, 3, 9, 82, 10};
SeisViz::simulate(a, "merge-sort");
SeisViz::simulate(bst, "insert", 5);
SeisViz::simulate(graph, "dijkstra", "A");
```

:::

**Simulate works on a copy.** The call takes a snapshot of `data` at that line and the site runs the algorithm on the snapshot. Your program's data doesn't change, and your program goes on as if the line wasn't there. That's why you can simulate `"remove"` and still use the full tree on the next line.

## The Simulate tab

Every `simulate` call becomes a chip in the **Simulate** tab, like `bst · insert (5)`. Pick a chip to see that run:

- the drawing, in the same style as [SeisViz](./seisviz), with the algorithm's variables (`t`, `k1`, `tmp`, `i`, `j`…) ringed on the nodes and cells they point to;
- a caption for each step, like `5 < 8: go left` or `rotateWithRightChild: 2 goes up, 1 goes down to the left`;
- the course's code, with the line that is running marked;
- for traversals and searches, the order so far on the Output strip.

Step with the arrow keys or play it. Everything in [Stepping and playback](./playback) works here too.

![simulate(avl, "insert", 3): the rotation step, k1 and k2 ringed, the course's rotateWithRightChild running](/img/simulate.png)

## Algorithms

The extra values after the name are what the algorithm needs, in order. Names are not case-sensitive, and the usual other spellings work too: `merge`, `mergesort`, `remove-max`, `poll`, `heappush`, `put`, `get`, `bfs` for a tree's level order, `mst` for Prim, and so on.

### Arrays and lists of values

| Name | Values |
|---|---|
| `bubble-sort`, `insertion-sort`, `selection-sort` | |
| `merge-sort`, `quick-sort`, `heap-sort` | |
| `binary-search`, `linear-search` | the value to find |
| `reverse` | |
| `rotate` | `k`, how far to rotate left |

Binary search on an array that isn't sorted still runs, but its first step warns you that it can miss the value.

`simulate(a, "merge-sort")` on `{38, 27, 43, 3, 9, 82, 10}`, merging `27 38` with `3 43` (the video plays the last merge):

![merge-sort: the two halves shaded, i, j and k marked, 27 copied into temp](/img/simulate-sort.png)

<details><summary>Watch it run</summary>

<video src="/video/simulate-sort.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

### Linked lists (`SLL`, `DLL`)

| Name | Values |
|---|---|
| `insert-first`, `insert-last` | the value |
| `insert-after`, `insert-before` | the value, then the element to insert after or before |
| `delete`, `find` | the value (`find` is for a singly linked list) |
| `mirror` | |
| `bubble-sort` | (doubly linked list) |

A list is the course's `SLL`/`DLL` (a `first` field, nodes with `succ`, and `pred` for a doubly linked list) or your own class of the same shape.

`simulate(list, "delete", 3)` on `1 → 2 → 3 → 4`: `tmp` stops on 2, and its link skips 3 (the old link is dashed):

![delete(3) on an SLL: tmp ringed on 2, the old link to 3 dashed](/img/simulate-list.png)

<details><summary>Watch it run</summary>

<video src="/video/simulate-list.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

### Stacks and queues

| Name | Values |
|---|---|
| `push`, `pop`, `peek` | `push` takes the value |
| `reverse` | (reverses a stack using a queue) |
| `evaluate-postfix` | the expression as text: `"5 9 + 2 *"` |
| `check-brackets` | the text: `"(a+b)*[c]"` |
| `infix-to-postfix` | the expression as text: `"(a+b)*c-d/e"` |
| `enqueue`, `dequeue`, `peek` | `enqueue` takes the value |
| `enqueue-front`, `dequeue-rear` | for a deque only (`Deque`, `LinkedList`, Python `deque`) |

Stacks: the course's `ArrayStack` and `LinkedStack`, `java.util.Stack`, a Python list, a C++ `stack`. Queues: `ArrayQueue` (circular, also drawn as a ring), `LinkedQueue`, the course's `PriorityQueue` (a sorted list), Java and Python queues and deques, a C++ `queue`. For a Python list or a Java `ArrayList`, the end of the list is the top.

`simulate(stack, "evaluate-postfix", "5 9 + 2 * 6 5 * +")`: the expression in a chip with the current token marked, and the stack after each push and pop:

![evaluate-postfix: 14.0 * 2.0 = 28.0 pushed on a LinkedStack, the expression's current token marked](/img/simulate-stack.png)

<details><summary>Watch it run</summary>

<video src="/video/simulate-stack.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

### Heaps

| Name | Values |
|---|---|
| `insert` | the value (it is sifted up) |
| `remove-max` / `remove-min` | |
| `build-heap`, `heap-sort`, `peek` | |

The course's `Heap` and a C++ `priority_queue` are **max-heaps**. A Java `PriorityQueue` and a Python list used with `heapq` are **min-heaps**, and the code shown compares the other way round. Asking for `remove-max` on a min-heap tells you which kind it is.

`simulate(heap, "remove-max")` on the max-heap `9 7 8 3 5 6`: the last element goes to the root and sinks, shown in the array and in the tree:

![remove-max: 6 moved to the root, i, left, right and largest marked, the heap also drawn as a tree](/img/simulate-heap.png)

<details><summary>Watch it run</summary>

<video src="/video/simulate-heap.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

### Hash tables (`CBHT`, `OBHT`)

| Name | Values |
|---|---|
| `insert` | the key, then the value |
| `search`, `delete` | the key |

The bucket of a key comes from your program: the helper records the key's `hashCode()` (Python `hash`, C++ `std::hash`) and, if your table has its own `hash(key)` method, what it returns. So a table with its own hash function gets the same buckets as in your program. In an `OBHT`, `delete` leaves a **former** entry, and later probes go past it.

`simulate(table, "delete", "cat")` on a CBHT with 5 buckets: the chain of bucket 2 is walked and `cat` is unlinked:

![delete(cat) in a CBHT: predNode on dan, the chain now skips cat, the old link dashed](/img/simulate-hash.png)

<details><summary>Watch it run</summary>

<video src="/video/simulate-hash.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

### Binary trees (BST, AVL)

| Name | Values |
|---|---|
| `insert`, `remove`, `find` | the value |
| `find-min`, `find-max` | |
| `inorder`, `preorder`, `postorder`, `level-order` | |
| `inorder-nonrecursive` | (with the explicit stack) |
| `mirror`, `leaves`, `inside-nodes`, `depth` | |

A tree with a `height` field in its nodes (the course's `AVLNode`) is an **AVL tree**. `insert` and `remove` then rebalance it with the course's single and double rotations, and show each height update. Removing a node with two children replaces it with the smallest value on its right, as in the course.

### General trees (`SLLTree`)

| Name | Values |
|---|---|
| `add-child` | the parent's value, then the new value |
| `remove` | the value (its whole subtree goes) |
| `print`, `count-max-children` | |

### Graphs

| Name | Values |
|---|---|
| `dfs`, `dfs-nonrecursive`, `bfs` | the start vertex |
| `shortest-path` | the start and the end vertex (unweighted: fewest edges) |
| `topological-sort` | (directed, no cycles) |
| `dijkstra` | the start vertex (weighted) |
| `prim` | the start vertex (weighted) |
| `kruskal` | (weighted) |

A graph can be the course's `AdjacencyListGraph` or `AdjacencyMatrixGraph`, a Java `Map` or Python `dict` from each vertex to its neighbours (a set, a list, or a map from neighbour to weight), a matrix of weights, or lists of neighbours by index. Neighbours are taken in the order your program has them, so the visiting order is the one your own code would give. Visited vertices turn green, and Dijkstra's distances are shown on the Output strip.

`simulate(graph, "bfs", "A")` on a `Map<String, List<String>>`: the visited set, the queue, and the order so far on the Output strip:

![BFS from A: visited vertices in green, vertex ringed on C, the queue and the Output strip](/img/simulate-graph.png)

<details><summary>Watch it run</summary>

<video src="/video/simulate-graph.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

## When it can't run

The chip shows the reason instead of steps:

- **an unknown name**: the message lists the algorithms that fit your data;
- **the wrong shape**, like `inorder needs a binary tree, but a is an array or list`;
- **missing values**, like `binary-search needs 1 more value(s): value`;
- a `null` link where the algorithm needs a node, which stops with a `NullPointerException` step, as the Java code would.

A run shows at most 500 steps, and a program keeps at most 50 `simulate` calls. **Copy without Seis lines** removes `simulate` lines like any other helper.
