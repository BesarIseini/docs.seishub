# Why is my solution too slow?

A problem says "**Too slow**" on a hidden test, but your program is right on the examples. The hidden test is big (generated, often n = 10⁵ or 10⁶), and your algorithm grows too fast. SeisTime shows **how fast** it grows.

The task here: count the pairs `i < j` with `a[i] + a[j] = k`.

## 1. Two solutions, both timed

```java
import java.util.*;

public class Main {
    static long pairsSlow(int[] a, int k) {
        long count = 0;
        for (int i = 0; i < a.length; i++)
            for (int j = i + 1; j < a.length; j++) {
                SeisTime.tick();
                if (a[i] + a[j] == k) count++;
            }
        return count;
    }

    static long pairsFast(int[] a, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        long count = 0;
        for (int x : a) {
            SeisTime.tick();
            count += seen.getOrDefault(k - x, 0);
            seen.merge(x, 1, Integer::sum);
        }
        return count;
    }

    @SeisTime
    static void slow(int n) {
        int[] a = SeisTime.randomArray(n);
        SeisTime.start();
        pairsSlow(a, n);
    }

    @SeisTime
    static void fast(int n) {
        int[] a = SeisTime.randomArray(n);
        SeisTime.start();
        pairsFast(a, n);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(pairsFast(a, k));
    }
}
```

- `pairsSlow` checks every pair: two nested loops.
- `pairsFast` remembers the numbers seen so far in a `HashMap`: one loop.
- Each `@SeisTime` method builds a random array of size `n` (not timed), then calls `SeisTime.start()` and runs one solution.
- `SeisTime.tick()` in the innermost loop counts **steps**: exact numbers that don't depend on how busy the server is.

## 2. Visualize

Give it some input (`4 5` and `1 4 2 3`) and press **Visualize**. Your program runs first and prints `2`; then the **Timing** tab measures both methods with n = 1, 2, 4, 8, …

- `slow` grows like **O(n²)**: when n doubles, the steps go ×4. Measuring stops around n = 65 536, when its share of the measuring time runs out.
- `fast` grows like **O(n)**: when n doubles, the steps go ×2, and it reaches n in the millions.

![The Timing tab: steps per run, growing like O(n²)](/img/too-slow.png)

## 3. What the numbers mean

For n = 10⁵, the slow solution makes about 5 · 10⁹ steps: far too many for a 1-second limit (roughly 10⁸ simple steps per second). The fast one makes 10⁵. **Count the steps for the largest n in the statement** before you write the code: n ≤ 10³ allows O(n²), n ≤ 10⁵ needs O(n log n) or O(n).

## 4. Before you hand in

**Copy without Seis lines** leaves both `@SeisTime` methods out and removes the `SeisTime.tick()` and `SeisTime.start()` calls.

## Try next

- Time your own sorting function against `Arrays.sort`.
- Python: the same with `@SeisTime def slow(n):` and `SeisTime.random_list(n)`.
