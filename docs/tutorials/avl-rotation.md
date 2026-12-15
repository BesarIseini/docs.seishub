# Fix an AVL tree that never rotates

The first version of an AVL `insert` usually puts the node in the right place and updates the heights, but doesn't rotate. The tree is still a valid BST, so the printed output looks fine, but it isn't balanced. Here you'll **catch that with a check**, **watch the course's insert do the rotation**, and then write it yourself.

Everything here runs in the [Playground](../guide/playground) (Java).

## 1. The program, without rotations

```java
public class Main {
    static class AVLNode {
        int info, height;          // a leaf has height 0, an empty tree -1 (as in the course)
        AVLNode left, right;
        AVLNode(int info) { this.info = info; }
    }

    static int height(AVLNode n) { return n == null ? -1 : n.height; }

    static AVLNode insert(AVLNode t, int x) {
        if (t == null) return new AVLNode(x);
        if (x < t.info) t.left = insert(t.left, x);
        else if (x > t.info) t.right = insert(t.right, x);
        t.height = Math.max(height(t.left), height(t.right)) + 1;
        return t;  // TODO: rebalance
    }

    public static void main(String[] args) {
        AVLNode root = null;
        for (int x : new int[]{10, 20}) root = insert(root, x);
        SeisViz.simulate(root, "insert", 30);  // what the course's insert does
        root = insert(root, 30);  // what mine does
        SeisViz.show("my insert 30", root, SeisViz.checkAVL(root));
    }
}
```

Two lines do the work:

- `SeisViz.checkAVL(root)` checks the tree in the snapshot and marks every node that breaks the AVL rules.
- `SeisViz.simulate(root, "insert", 30)` runs the **course's** AVL insert on a copy of the tree, before your insert changes it.

## 2. The check

Press **Visualize**. The Snapshots tab shows your tree after inserting 30:

![checkAVL: 10 ringed in red, balance -2](/img/tut-avl-broken.png)

The check finds one problem: **10 is out of balance**, with a left height of 0, a right height of 2 and a balance of −2. Inserting 10, 20, 30 in order makes a chain leaning right. A plain BST is allowed to do that, but an AVL tree isn't.

## 3. What the course does

Open the **Simulate** tab. It has one chip, `root · insert (30)`. Step through it with `→`:

1. `30 > 10: go right`, then `30 > 20: go right`, then `An empty place: a new node 30`.
2. On the way back up, the heights are updated: `20: height = 1`.
3. `10 is out of balance: heights -1 and 1`, so a rotation is needed.
4. `rotateWithRightChild: 20 goes up, 10 goes down to the left`. `k1` and `k2` are ringed in the tree, and the course's `rotateWithRightChild` is marked in the code next to it.
5. `New heights: 10 = 0, 20 = 1`, and `Done: the root is 20`.

![The course's insert: the rotation step, k1 and k2 ringed](/img/tut-avl-course.png)

The rotation is a **single left rotation** at 10, because the new value went right and then right again. If it had gone right and then left (insert 10, 30, 20), you'd see a double rotation instead. Try `simulate` on that order too.

## 4. Write the rotation

Copy the course's rotation and call it when the right side is two higher. This handles the right–right case from step 3:

```java
static AVLNode rotateWithRightChild(AVLNode k1) {
    AVLNode k2 = k1.right;
    k1.right = k2.left;
    k2.left = k1;
    k1.height = Math.max(height(k1.left), height(k1.right)) + 1;
    k2.height = Math.max(height(k2.right), k1.height) + 1;
    return k2;
}

static AVLNode insert(AVLNode t, int x) {
    if (t == null) return new AVLNode(x);
    if (x < t.info) t.left = insert(t.left, x);
    else if (x > t.info) {
        t.right = insert(t.right, x);
        if (height(t.right) - height(t.left) == 2 && x > t.right.info) t = rotateWithRightChild(t);
    }
    t.height = Math.max(height(t.left), height(t.right)) + 1;
    return t;
}
```

Then check after **every** insert:

```java
for (int x : new int[]{10, 20, 30, 40, 50}) {
    root = insert(root, x);
    SeisViz.show("my insert " + x, root, SeisViz.checkAVL(root));
}
```

Every snapshot now says **✓ AVL root: correct**, and after 50 the root is 20 with 10 on the left and 40 (with 30 and 50) on the right.

![After inserting 10 to 50: the check is correct](/img/tut-avl-fixed.png)

## 5. Before you hand in

**Copy without Seis lines** removes the `show` and `simulate` lines, so the code compiles on Moodle.

## Try next

- Write the other three cases (left–left, left–right, right–left). Insert in an order that needs each one, and compare with `SeisViz.simulate(root, "insert", x)` before your insert.
- Do `remove` the same way: `SeisViz.simulate(root, "remove", x)` shows which value replaces a node with two children, and where the tree gets rebalanced.
- `checkAVL` also catches a stored `height` that's wrong. Forget the `t.height = …` line and see which nodes it marks.
