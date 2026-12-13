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
- Only what you pass is drawn. To see local variables, pass them too.

Compared with the previous snapshot, **new objects and changed fields, cells and values are highlighted**. Click the drawing and use the **arrow keys** to step through the snapshots; zoom with the buttons.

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
| Array stack/queue | an array next to int fields (`depth`, `front`/`rear`/`length`, `size`) | the unused cells greyed, top/front/rear marked |
| Heap | a class whose name contains `Heap` | its array, also drawn as a tree |
| Graph | adjacency lists (a map from vertices to sets/lists, or to maps vertex → weight), an adjacency matrix, a list of edge objects | the data as it is, with a picture of the graph under it |

Small value objects with a `toString` (a `MapEntry`, a `Student`) are written in place instead of as boxes. In Java, `java.util.Stack` marks its top, deques their first and last element, and a `PriorityQueue` is also drawn as its heap.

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
