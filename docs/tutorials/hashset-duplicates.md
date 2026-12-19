# Why does my HashSet keep duplicates?

You put the same point in a `HashSet` twice, and `size()` says 3 instead of 2. `contains` can't find a point that's obviously there. Both have the same cause: `equals` and `hashCode` don't agree. SeisViz shows it.

## 1. The program

```java
import java.util.*;

public class Main {
    static class Point {
        int x, y;
        Point(int x, int y) { this.x = x; this.y = y; }

        @Override
        public boolean equals(Object o) {
            if (!(o instanceof Point)) return false;
            Point p = (Point) o;
            return x == p.x && y == p.y;
        }

        public String toString() { return "(" + x + ", " + y + ")"; }
    }

    public static void main(String[] args) {
        Set<Point> visited = new HashSet<>();
        visited.add(new Point(1, 2));
        visited.add(new Point(3, 4));
        visited.add(new Point(1, 2));
        SeisViz.show(visited);
        System.out.println(visited.size());
    }
}
```

It prints **3**.

## 2. Visualize

Press **Visualize**. Two things point at the problem:

- a note over the result: *Point overrides equals but not hashCode…*;
- in the drawing, both `(1, 2)` are marked red, and the check says why: *equal, but their hash codes differ, so both are kept*.

![A HashSet with (1, 2) twice, both marked red](/img/seisviz-dups.png)

A `HashSet` first looks at the **hash code** to find the bucket, and only then asks `equals`. Without your own `hashCode`, every object gets a different one (from its address), so the second `(1, 2)` goes into another bucket and `equals` is never even asked.

## 3. Fix it

Compute the hash code from **the same fields** that `equals` compares:

```java
@Override
public int hashCode() {
    return Objects.hash(x, y);
}
```

Visualize again: the set has two points, the note is gone, and it prints 2.

## 4. Don't change what's inside

There's a second way to get "duplicates", even with a correct `hashCode`: changing an object **after** it went into the set.

```java
Point a = new Point(1, 2);
Point b = new Point(3, 4);
visited.add(a);
visited.add(b);
b.x = 1;
b.y = 2;
SeisViz.show(visited);
System.out.println(visited.contains(new Point(3, 4)));
```

Now `a` and `b` are equal, and the check marks them: *equal and the same hash code: one of them was changed after it was put in*. `b` still sits in the bucket for `(3, 4)`, under its old hash code, so the set holds two equal points. And `contains(new Point(3, 4))` is `false`, because no point is (3, 4) any more. Take an object out of the set, change it, and put it back in instead, or make its fields `final`.

## Try next

- Use a `HashMap<Point, String>`: its keys are checked the same way.
- Write `equals(Point p)` instead of `equals(Object o)`: the note explains why the set never calls it.
- Python: give a class `__eq__` but no `__hash__`, and you'll get a note: Python then makes the objects unhashable, so `set()` raises `TypeError`.
- A `record Point(int x, int y)` has both methods already: no note, no duplicates.
