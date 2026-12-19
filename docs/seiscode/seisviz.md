# SeisViz

`SeisViz.show(...)` takes a **snapshot** of the values you pass and of everything they point to. Visualize draws the snapshots one after another, like [Python Tutor](https://pythontutor.com): the values on the left, the objects they reach on the right, with arrows.

## The calls

::: code-group

```java [Java]
SeisViz.show(tree);  // one structure
SeisViz.show("after insert", list, n);  // a caption, then the values
SeisViz.show(arr, SeisViz.at(lo, hi));  // arr with lo and hi marked
SeisViz.show(dp, SeisViz.cell(i, j));  // cell (i, j) of a table, like a DP table
SeisViz.show(root, SeisViz.node(curr, prev));  // curr and prev ringed and named
```

```python [Python]
SeisViz.show(tree)
SeisViz.show("after insert", lst, n)
SeisViz.show(arr, SeisViz.at(lo, hi))
SeisViz.show(dp, SeisViz.cell(i, j))
SeisViz.show(root, SeisViz.node(curr, prev))
```

```cpp [C++]
SeisViz::show(tree);
SeisViz::show("after insert", list, n);
SeisViz::show(arr, SeisViz::at(lo, hi));
SeisViz::show(dp, SeisViz::cell(i, j));
SeisViz::show(root, SeisViz::node(curr, prev));
```

:::

- Each value is shown under the **name you passed**: `show(list, n)` shows `list` and `n`. An expression is shown as written: `show(a[i])` shows `a[i]`.
- The first argument is the **caption** when it is a text written in the call: `"after insert"`, or a text that starts with one, like `"after pass " + i` in Java or `f"round {k}"` in Python. In C++ only a plain string literal is a caption. A text in a variable is drawn as a value.
- `SeisViz.at(...)` marks positions in the array or list just before it, labelled with the variable names (`lo`, `hi`). `SeisViz.cell(i, j)` marks one cell of a 2D array.
- `SeisViz.node(...)` rings the nodes you pass and names them; see [Pointing at nodes](#pointing-at-nodes).
- `range`, `watch`, `visit`, `emit` and `showIf` are explained in [Ranges, watches, visited and output](#ranges-watches-visited-and-output), and the `check…` calls in [Checks](#checks).
- Only what you pass is drawn. To see local variables, pass them too.

Compared with the previous snapshot, **new objects and changed fields, cells and values are highlighted**. Click the drawing and use the **arrow keys** to step through the snapshots, and zoom with the buttons. Your code is shown next to the drawing with the snapshot's line marked; see [Stepping and playback](./playback).

## Pointing at nodes

When you walk a tree, a list or a graph, the interesting thing is **where you are**: `curr`, `prev`, `parent`. Pass them in `SeisViz.node(...)` and each one gets an orange ring and a tag with its name, right on the node in the picture:

```java
BNode curr = root, parent = null;
while (curr != null) {
    SeisViz.show("looking for " + x, root, SeisViz.node(curr, parent));
    parent = curr;
    curr = x < curr.info ? curr.left : curr.right;
}
```

![SeisViz.node: curr and parent ringed and named in a binary search tree](/img/seisviz-node.png)

- **Objects** (tree nodes, list nodes, any object) are ringed wherever they are drawn. Two names on the same node share one tag: `curr, parent`.
- **Plain values** (an `int` or a `String`) ring the graph vertex, tree node or list node that shows that value: `SeisViz.node(v)` while you run BFS over an adjacency list of numbers.
- A **null** (`parent` above, on the first step) is listed on the left as `parent  null`, and so is a value that nothing in the picture shows.
- An object that nothing else you passed reaches gets its own row on the left, with an arrow to it.

The ring is orange so it doesn't mix with the blue of **what changed** since the previous snapshot. Works the same in Java, Python and C++ (pointers in C++: `SeisViz::node(curr)`).

## Ranges, watches, visited and output

These help with algorithms on arrays, trees and graphs:

::: code-group

```java [Java]
SeisViz.show(arr, SeisViz.range(lo, hi));  // arr[lo..hi] shaded and labelled
SeisViz.show(tree, SeisViz.watch("balance", bf));  // a value in a chip above the drawing
SeisViz.visit(node);  // drawn green as visited from now on
SeisViz.emit(node.info);  // one more item on the Output strip
SeisViz.showIf(i == n - 1, arr);  // a snapshot only when the condition holds
```

```python [Python]
SeisViz.show(arr, SeisViz.range(lo, hi))
SeisViz.show(tree, SeisViz.watch("balance", bf))
SeisViz.visit(node)
SeisViz.emit(node.val)
SeisViz.show_if(i == n - 1, arr)  # showIf works too
```

```cpp [C++]
SeisViz::show(arr, SeisViz::range(lo, hi));
SeisViz::show(tree, SeisViz::watch("balance", bf));
SeisViz::visit(node);
SeisViz::emit(node->val);
SeisViz::showIf(i == n - 1, arr);
```

:::

- `range(lo, hi)` shades the cells from `lo` to `hi` of the array or list just before it, with both ends included. It's labelled with the names you wrote, like `lo..hi [5..9]`. An empty range (`hi < lo`, like when a binary search ends without finding anything) is only named, with ∅ after it. You can use it together with `at(mid)`.
- `watch(label, value)` shows a value that isn't part of the data, like `a[mid]`, a balance factor or a running sum, in a chip above the picture. It's highlighted when it changes.
- `visit(x)` marks an object or a value as **visited**. It stays green in every later snapshot, which is what you want for BFS, DFS and traversals. A plain value colours the graph vertex or tree node that shows it. `visit` doesn't take a snapshot by itself.
- `emit(x)` adds `x` to the **Output** strip under the drawing. Use it for the order of a traversal (`8 3 10 …`) without mixing it into what your program prints. The newest item is highlighted.
- `showIf(condition, ...)` is `show(...)` that only takes a snapshot when the condition is true. Use it to keep only the interesting steps of a long loop, or only the passes that swapped something.

![Binary search: lo..hi shaded, mid marked, a[mid] watched](/img/seisviz-range.png)

![Level order: visited nodes in green, the queue's cells linked to the tree, the Output strip](/img/seisviz-visit.png)

## What changed

Compared with the previous snapshot, new objects and changed fields, cells and values are highlighted in blue. Two more things help you follow pointer code:

- **Show previous links** (on by default): a link that changed is also drawn **dashed where it pointed before**, for one snapshot. After `head.next = head.next.next` you see the old arrow to the removed node next to the new one.
- **Hover a cell** that holds an object or a value, and the same object or value lights up wherever else it is drawn. Hover a queue cell during BFS to see its node in the tree, or a stack entry to see its vertex in the graph.

A node that nothing you passed reaches any more isn't in the snapshot, so keep a variable on it to see where the old link went:

```java
SeisViz.show("before", head);
SLLNode<Integer> removed = head.succ;
head.succ = head.succ.succ;
SeisViz.show("2 removed", head, removed);
```

![head.succ = head.succ.succ: 1 now points to 3, and its old link to 2 is dashed](/img/seisviz-changed.png)

<details><summary>Watch it run</summary>

<video src="/video/seisviz-changed.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

## Structures inside structures

When a node of a tree or a list holds **another tree or list** (a subject with a tree of its students, a department with a list of its staff), the inner one is folded into a **chip** on its owner, like `students: tree of 4 ▸`. That keeps a big structure readable.

- **Click the chip** to draw the inner structure. It's placed level with its owner, with its arrow coming out of the chip. Click the chip again to fold it.
- What you open stays open as you step, and the chip shows the size at each step.
- An inner field that is `null` is shown as a badge, like `students=null`.
- To see every field of a node, inner ones included, click the node to open it in the [inspector](./playback#looking-inside-an-object).

![A tree of subjects: APS and VBS each hold a tree of students, folded into chips](/img/seisviz-chips.png)

## Checks

A check tells you whether your structure is still correct, and marks what's wrong in red, right on the node or cell:

::: code-group

```java [Java]
SeisViz.show(root, SeisViz.checkBST(root));
SeisViz.show(root, SeisViz.checkAVL(root));
SeisViz.show(heap, SeisViz.checkHeap(heap));  // max-heap; checkMinHeap for a min-heap
SeisViz.show(list, SeisViz.checkList(list));
```

```python [Python]
SeisViz.show(root, SeisViz.check_bst(root))  # checkBST works too
SeisViz.show(root, SeisViz.check_avl(root))
SeisViz.show(heap, SeisViz.check_heap(heap))  # check_min_heap for a min-heap
SeisViz.show(lst, SeisViz.check_list(lst))
```

```cpp [C++]
SeisViz::show(root, SeisViz::checkBST(root));
SeisViz::show(root, SeisViz::checkAVL(root));
SeisViz::show(heap, SeisViz::checkHeap(heap));
SeisViz::show(head, SeisViz::checkList(head));
```

:::

| Check | What it looks for |
|---|---|
| `checkBST` | a value on the wrong side of an ancestor (smaller ones left, larger ones right), and a node reached twice (not a tree) |
| `checkAVL` | everything `checkBST` looks for, plus a node out of balance (heights differ by more than 1) and a stored `height` field that doesn't match the real height |
| `checkHeap` / `checkMinHeap` | a child larger (or, for `checkMinHeap`, smaller) than its parent, by index in the array. The heap is also drawn as a tree. |
| `checkList` | a list that loops back on itself; in a doubly linked list, a `prev`/`pred` that doesn't point back and a first node whose `prev` isn't null; `size` and `last` fields that don't match the list |

Over the drawing you get **✓ correct** or a list of the problems, like `20 is out of balance: left height 0, right height 2 (balance -2)`. If what you passed doesn't have the right shape, the check says it has nothing to check. A check never changes your data: it looks at the snapshot.

![checkAVL on a tree that was never rotated: two nodes out of balance](/img/seisviz-check.png)

## Sets and maps: equals and hashCode

A `HashSet` or `HashMap` of your own objects only works if `equals` and `hashCode` agree. When they don't, a set quietly keeps "duplicates", and `contains` finds nothing. SeisHub looks for that in two places, with nothing added to your code.

**In the code**, when you Run, Check or Visualize, you get a note when a class:

- overrides `equals` but not `hashCode` (two equal objects get different hash codes);
- has `equals(Point p)` instead of `equals(Object o)`, so sets and maps never call it;
- overrides `hashCode` but not `equals`;
- in Python, defines `__eq__` without `__hash__` (the objects can't go in a set at all) or `__hash__` without `__eq__`.

Records and enums (Python dataclasses) get these methods for free and are skipped.

**In the drawing**, every `HashSet`, `HashMap`, `Hashtable` and `ConcurrentHashMap` you show (Python sets, frozensets and dict keys) is checked for two elements that are equal but both kept. They're marked red, and the check says why:

- *equal, but their hash codes differ*: `hashCode` doesn't use the same fields as `equals`, or isn't there;
- *equal and the same hash code*: one of them was **changed after it was put in**. It now sits in the wrong bucket, and `contains` and `remove` won't find it.

```java
Set<Point> visited = new HashSet<>();
visited.add(new Point(1, 2));
visited.add(new Point(3, 4));
visited.add(new Point(1, 2));   // equals says it's already there, but there's no hashCode
SeisViz.show(visited);
```

![A HashSet with (1, 2) twice, both marked red: equal, but their hash codes differ](/img/seisviz-dups.png)

The check calls your `equals` and `hashCode` on at most 200 elements. Whatever they print is left out of your output, and they're never shown as extra calls. A tutorial: [Why does my HashSet keep duplicates?](../tutorials/hashset-duplicates)

## Running the course's algorithms

`SeisViz.simulate(arr, "merge-sort")` runs the **course's own algorithm** step by step on a copy of your data, with its Java code next to the picture. See [Simulate](./simulate).

## What gets drawn

Everything is drawn generically:

- objects: a box with the class name and one row per field;
- arrays, lists and sets of plain values: a row of cells with their indexes;
- arrays and lists of objects: a column of cells, each with an arrow;
- 2D arrays: a grid; maps and dictionaries: a two-column table.

Common **data structures are recognised by their shape**, so the course's classes and your own both work:

| Structure | Recognised by | Drawn as |
|---|---|---|
| Binary tree (BST, AVL…) | a node with two fields of its own type (`left`, `right`) | a tree, values in circles; other fields (e.g. AVL `height`) as small badges |
| General tree (`SLLTree`) | `firstChild` + `sibling` | a tree with all children |
| Linked list (`SLL`, `DLL`) | one field of its own type (`succ`/`next`), or two (`pred` + `succ`) | a chain, with the prev arrows under it |
| Array stack/queue | an array next to int fields (`depth`, `front`/`rear`/`length`, `size`) | the unused cells greyed, top/front/rear marked; a circular queue also as a **ring** |
| Hash table (`CBHT`) | an array of buckets that hold chains of entries | the buckets and their chains, with n, m, the load factor and the longest chain under them |
| Hash table (`OBHT`) | an array of entries (key and value), with `null`s and maybe a `former` entry | one row per bucket; empty and former buckets greyed; n, m and the load factor |
| Union-find | a `parent` array where a root points to itself (or holds a negative size) | the array, with its **forest** under it, arrows going up to the roots |
| Heap | a class whose name contains `Heap` | its array, also drawn as a tree |
| Graph | adjacency lists (a map from vertices to sets/lists, or to maps vertex → weight), an adjacency matrix, a list of edge objects | the data as it is, with a picture of the graph under it |

Small value objects with a `toString` (a `MapEntry`, a `Student`) are written in place instead of as boxes. A sorted collection (`TreeSet`, `TreeMap`, `PriorityQueue`) says how it is ordered in its header: `TreeSet (3) · compareTo` when its elements compare themselves, `· natural order` for numbers and strings, or its comparator (`· Comparator (reverse order)`, or the variable it came from).

![A TreeSet ordered by compareTo and one in reverse order](/img/seisviz-order.png) In Java, `java.util.Stack` marks its top, deques their first and last element, and a `PriorityQueue` is also drawn as its heap.

## Python

The same calls, without an import. Lists, tuples, dicts, sets, deques, named tuples and your own classes are drawn. Python also records every line it runs; see [Steps](./steps).

## C++

C++ can't list a struct's fields by itself, so write `SEIS_FIELDS(...)` inside the struct or class with the fields to draw:

```cpp
struct Node {
    int val;
    Node* next;
    SEIS_FIELDS(val, next);  // the fields to draw
};
...
SeisViz::show(head, v, SeisViz::at(i));
```

Vectors, arrays, maps, sets, stacks, queues, priority queues, pairs and pointers are drawn as they are. No `#include` is needed. **Copy without Seis lines** removes the `SEIS_FIELDS` lines as well.

## Example: insertion sort

```java
public class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 4, 6, 1, 3};
        for (int i = 1; i < a.length; i++) {
            int x = a[i], j = i - 1;
            while (j >= 0 && a[j] > x) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = x;
            SeisViz.show("after pass " + i, a, SeisViz.at(i));
        }
    }
}
```

Visualize shows one snapshot per pass, with the cells that moved highlighted and `i` marked under the array.
