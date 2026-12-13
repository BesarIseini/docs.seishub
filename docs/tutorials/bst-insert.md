# Follow a search down a BST

Inserting into a binary search tree is a walk from the root: go left when the key is smaller, right otherwise, until you fall off the tree. Bugs hide in that walk: the wrong comparison, losing the parent, attaching on the wrong side. Here you'll **watch the walk**.

## 1. The program

```java
import java.util.*;

public class Main {
    static class BNode { int info; BNode left, right; BNode(int i) { info = i; } }

    static BNode insert(BNode root, int x) {
        if (root == null) return new BNode(x);
        BNode curr = root, parent = null;
        while (curr != null) {
            SeisViz.show("looking for " + x, root, SeisViz.node(curr, parent));
            parent = curr;
            curr = x < curr.info ? curr.left : curr.right;
        }
        if (x < parent.info) parent.left = new BNode(x); else parent.right = new BNode(x);
        return root;
    }

    public static void main(String[] args) {
        BNode root = null;
        for (int x : new int[]{8, 3, 10, 1, 6}) root = insert(root, x);
        Map<Integer, List<Integer>> adj = new TreeMap<>();
        adj.put(1, List.of(2, 3)); adj.put(2, List.of(3)); adj.put(3, List.of(1));
        SeisViz.show(adj, SeisViz.node(2));
        SeisViz.show(root, SeisViz.node(6, 99));
        BNode lonely = new BNode(42);
        SeisViz.show(root, SeisViz.node(lonely));
        System.out.println("done");
    }
}
```

The one line that matters is in the loop:

```java
SeisViz.show("looking for " + x, root, SeisViz.node(curr, parent));
```

- `root` draws the whole tree;
- `SeisViz.node(curr, parent)` rings the two nodes and labels them `curr` and `parent`;
- the caption says which key is being inserted.

## 2. Visualize

Press **Visualize** (no input needed) and step through the snapshots with the arrow keys:

![curr and parent ringed in the tree while 1 is inserted](/img/seisviz-node.png)

- At the start of each insertion, `curr` is on the root and `parent` is `null` (shown on the left).
- Each step moves `curr` one level down; `parent` follows one step behind.
- When `curr` falls off the tree, `parent` is where the new node goes.

## 3. Break it on purpose

Change `x < curr.info` to `x > curr.info` in the loop and visualize again. `curr` now walks the **wrong way** from the first step: inserting 10, it goes left of 8. The new node ends up in the wrong subtree, and the tree is no longer a search tree. In the picture you see it on the first wrong step; from printed output it takes much longer.

## 4. Before you hand in

Press **Copy without Seis lines**. The `SeisViz.show(...)` line is removed (the loop keeps its other lines), so the code compiles on Moodle.

## Try next

- Do the same for **deletion** with two children: `SeisViz.node(curr, successor)`.
- Python works the same way: `SeisViz.show(root, SeisViz.node(curr, parent))`.
- With an adjacency list of numbers, `SeisViz.node(v)` rings the vertex `v` you are visiting in BFS or DFS.
