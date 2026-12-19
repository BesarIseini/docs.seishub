# SeisTrace

Put `@SeisTrace` on a function (in C++, `SEIS_TRACE(...)` as its first line) and Visualize draws **every call of it as a tree**: the arguments of each call and what it returned. It's made for recursion.

::: code-group

```java [Java]
public class Main {
    @SeisTrace
    static int fib(int n) {
        if (n < 2) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        System.out.println(fib(5));
    }
}
```

```python [Python]
@SeisTrace
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(5))
```

```cpp [C++]
#include <iostream>

long fib(int n) {
    SEIS_TRACE(n);  // the arguments to show
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    std::cout << fib(5) << std::endl;
}
```

:::

The **Calls** tab steps through the calls one event at a time, each call starting or returning:

- the calls running at that moment (the call stack) are tinted, and this step's call has a thick outline;
- hover a call to see its arguments by name;
- a call that throws shows the exception.

![The Calls tab for fib(5): the running calls tinted, repeated calls dashed](/img/seistrace.png)

Stepping through `fib(4)`: each step is one call starting or returning, and the tree grows as the calls are made.

<details><summary>Watch it run</summary>

<video src="/video/seistrace-calls.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

## Repeated calls

Calls with **the same arguments as an earlier call are dashed**. The summary counts them: that's the same work done again, which memoization would save. In `fib(5)` above, `fib(2)` alone is called three times.

- The first of a group of equal calls gets a badge with **how many there are**: `×3`.
- **Hover** any of them to light up all the others.
- Arguments are compared **by value**. Two arrays or lists with the same contents are equal, and so are strings and numbers. Objects that don't define their own `equals` (Python `__eq__`), like tree nodes, are only equal to themselves. `sum([1, 2])` twice is a repeat, but `height(node)` on two different nodes with the same value is not.

## Folding

**Click a call** to see it in full in the inspector: each argument, what it returned (only once it has returned), how many equal calls there are, and how many calls it made, all the way down.

A deep recursion makes a wide tree. **Fold its calls**, in the inspector, hides everything the call made. The call stays, with a `+n` badge for the number of calls hidden under it, and if the current step is inside it, the folded call is highlighted instead. Click the `+n` badge to unfold it, or use **Unfold all**.

![fib(6) with its second fib(4) folded: one box with a +8 badge for the 8 calls hidden under it](/img/seistrace-fold.png)

Like the other tabs, Calls has the [playback controls](./playback): `Shift+→` for the next step where something changed, your code with the call's line marked, and SVG/PNG export of the tree.

## Methods of an object

On a method that isn't static, each call also shows **the object it was called on**, written the way its `toString` writes it: `Besar 95.compareTo(John 80)`. Click the call to see it as `this` in the inspector, field by field.

That makes `compareTo` easy to follow. Put `@SeisTrace` on it and see every comparison a `TreeSet`, `TreeMap`, `Collections.sort` or `PriorityQueue` makes, with its result:

```java
static class Student implements Comparable<Student> {
    String name;
    int points;
    Student(String name, int points) { this.name = name; this.points = points; }

    @SeisTrace
    public int compareTo(Student other) {
        return Integer.compare(other.points, points);  // more points first
    }

    public String toString() { return name + " " + points; }
}
```

![Three compareTo calls made by a TreeSet, each with the object it was called on](/img/seistrace-this.png)

Adding John, Besar and Jane to a `TreeSet` makes three calls. The first, `John 80.compareTo(John 80)`, is Java checking that the first element can be compared at all. Then Besar and Jane are each compared with John, the root of the tree. A negative result puts the new element before John, a positive one after.

The line shown for a call is the line of **your code** that led to it (here, the `add`), not a line inside Java.

## Comparators

A comparator you write as a lambda or with `Comparator.comparing(...)` has no method to put `@SeisTrace` on. Wrap it in `SeisTrace.comparator(...)` instead:

```java
names.sort(SeisTrace.comparator(Comparator.comparing(String::length)));
TreeMap<String, Integer> byLength = new TreeMap<>(SeisTrace.comparator((a, b) -> a.length() - b.length()));
```

Each comparison is then a call `compare(a, b)` in the tree, with its result. The wrapper changes nothing else: the comparator is the same, and outside Visualize (and in **Copy without Seis lines**) `SeisTrace.comparator(c)` is just `c`. Python has `SeisTrace.comparator(cmp)` for `functools.cmp_to_key` and `SeisTrace.key(f)` for a `key=` function.

In snapshots, a lambda held in a field or variable is written as `λ Comparator` (Java) or `λ (line 12)` (Python) instead of `Main$$Lambda$14/0x…` or `<function <lambda> at 0x…>`.

## Details

- Java: any method with a body, static or not. Constructors and abstract methods can't be traced; you get a note if `@SeisTrace` is on one.
- Python: `@SeisTrace` or `@seis_trace`, on functions and methods. `self` isn't shown as an argument, but as the object the method was called on.
- You can trace several functions at once; their calls go in the same tree.
- C++: write `SEIS_TRACE(...)` as the **first line** of the function's body, with the arguments you want shown. Each `return` in that function is recorded (returns inside a lambda are left alone), and so is a function that ends without returning (`void`) or leaves with an exception. Arguments are written like in [SeisViz](./seisviz): vectors and arrays as lists, strings quoted, a pointer to a struct with [`SEIS_FIELDS`](./seisviz#c) as `&` and its first field. In C++ the line shown for a call is the `SEIS_TRACE` line, not the line it was called from.
- Only the first 2000 calls are recorded.
- **Copy without Seis lines** removes the `@SeisTrace` and `SEIS_TRACE(...)` lines.
