# My output looks right but the test fails

The example passes, but a hidden test fails, or your program prints the right kind of answer but the wrong number. Often the problem isn't the algorithm but **reading the input**: a loop that reads one value too few, or reading by lines when the values are split over several lines. The Input panel under **Run** shows exactly what your program read.

## 1. One too few

The task: the first line is n, then come n numbers; print the largest.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int max = Integer.MIN_VALUE;
        for (int i = 1; i < n; i++) {
            max = Math.max(max, sc.nextInt());
        }
        System.out.println(max);
    }
}
```

Put this in **Input for Run** and press **Run**:

```text
4
7 3
9
12
```

It prints `9`, not `12`. The **Input** panel under the output is open, because something looks wrong: **read 3 of 4 line(s): from line 4 on, nothing was read**. The `12` is crossed out: the program never read it. The loop starts at `i = 1`, so it runs n − 1 times. Start it at `0` and Run again: **all input read**, and the panel folds itself.

## 2. Lines that aren't what you think

The same task in Python:

```python
n = int(input())
numbers = list(map(int, input().split()))
print(max(numbers))
```

With the same input it prints `7`. The panel says **read 2 of 4 line(s)**: one `input()` reads **one line**, so `numbers` is `[7, 3]` and `9` and `12` are never read. The task said "n numbers", not "n numbers on one line". Read them all, wherever they are:

```python
import sys
data = sys.stdin.read().split()
n = int(data[0])
numbers = list(map(int, data[1:1 + n]))
print(max(numbers))
```

## 3. Asking for too much

Make the input shorter than n says (`4`, then only `7 3`) and Run the Java version: it crashes with `NoSuchElementException`, and the panel says **all input read (2 line(s)), then the program asked for more: there was no more input**. When a test gives exactly the input the task describes, that crash means your program expects more than the task promises.

![The Input panel: the read input in green, the unread rest crossed out](/img/input-panel.png)

## Try next

- Read with `BufferedReader` and `readLine()` instead: the panel shows each whole line in green as it's read.
- Press **Visualize** with the same input: the Input panel is under its output too, next to your snapshots.
- The panel isn't on **Check**: copy a failing test's input into **Input for Run** to look at it.
