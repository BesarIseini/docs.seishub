# SeisTime

`@SeisTime` measures **how the running time of your code grows** with the input size n, and says which growth fits: O(1), O(log n), O(n), O(n log n), O(n²), O(n³) or exponential.

Put it on a function with **one parameter, the size n**: a static method with an `int` or `long` n in Java, or a function in Python. The function builds an input of size n and runs the code you want to measure:

::: code-group

```java [Java]
public class Main {
    static void bubbleSort(int[] a) {
        for (int i = 0; i < a.length; i++)
            for (int j = 0; j + 1 < a.length - i; j++)
                if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    }

    @SeisTime
    static void sorting(int n) {
        int[] a = SeisTime.randomArray(n);   // the input (not timed)
        SeisTime.start();                    // timing starts here
        bubbleSort(a);                       // the work being timed
    }

    public static void main(String[] args) {
        // your normal program; it runs first
    }
}
```

```python [Python]
def bubble_sort(a):
    for i in range(len(a)):
        for j in range(len(a) - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]

@SeisTime
def sorting(n):
    a = SeisTime.random_list(n)   # the input (not timed)
    SeisTime.start()              # timing starts here
    bubble_sort(a)                # the work being timed
```

:::

After your program has run normally, Visualize calls the function with **n = 1, 2, 4, 8, …** and the **Timing** tab shows a chart and a table of the times, with the best-fitting growth ("Grows like O(n²)"). When two fit the measurements equally well, both are named.

![The Timing tab for bubble sort: grows like O(n²)](/img/seistime.png)

## Helpers

| Call | What it does |
|---|---|
| `SeisTime.start()` | Starts the clock. What runs before it (building the input) isn't measured. Without it, the whole function is timed. |
| `SeisTime.tick()` / `SeisTime.tick(k)` | Counts one step (or k). The tab can then show **steps instead of time**: exact counts, while times vary with the server's load. |
| `SeisTime.randomArray(n)` (Java) | n random ints from 0 to 10n − 1, the same ones for the same n. |
| `SeisTime.random_list(n)` (Python) | The same, as a list. |

Put `SeisTime.tick()` in the innermost loop to count comparisons or swaps.

## Example: two searches, counted in steps

Two `@SeisTime` functions in one program get a chart each. Here `tick()` counts one step per element looked at:

```java
static int linearSearch(int[] a, int x) {
    for (int i = 0; i < a.length; i++) {
        SeisTime.tick();
        if (a[i] == x) return i;
    }
    return -1;
}

static int binarySearch(int[] a, int x) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        SeisTime.tick();
        int mid = (lo + hi) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}

@SeisTime
static void linear(int n) {
    int[] a = SeisTime.randomArray(n);
    Arrays.sort(a);
    SeisTime.start();
    linearSearch(a, -1);   // not there: the worst case
}

@SeisTime
static void binary(int n) {
    int[] a = SeisTime.randomArray(n);
    Arrays.sort(a);
    SeisTime.start();
    binarySearch(a, -1);
}
```

The steps double with n for `linear` (×2.00 in the table: O(n)) and grow by one for `binary` (O(log n)). The times next to them jump around at small sizes; the steps don't.

![Timing in steps: binary(n) grows like O(log n), linear(n) like O(n)](/img/seistime-steps.png)

## How it measures

- Each size is run again and again for about 20 ms, and the average is shown. Your output is hidden while measuring.
- Small sizes are mostly noise; the larger ones decide the fit. When n doubles, ×2 means linear, ×4 quadratic, a little over ×2 n log n.
- Measuring stops when one run takes more than 1.5 s, when the time for measuring (about 12 s) would run out, at the largest size, or when the function runs out of memory, recurses too deep or throws. The tab says why it stopped.
- The axes can be linear or logarithmic.

**Copy without Seis lines** leaves the whole `@SeisTime` function out, along with the `SeisTime` calls in your other code.
