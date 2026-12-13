# SeisTrace

Put `@SeisTrace` on a function and Visualize draws **every call of it as a tree**: the arguments of each call and what it returned. It's made for recursion.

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

:::

The **Calls** tab steps through the calls one event at a time, each call starting or returning:

- the calls running at that moment (the call stack) are tinted, and this step's call has a thick outline;
- hover a call to see its arguments by name;
- a call that throws shows the exception.

![The Calls tab for fib(5): the running calls tinted, repeated calls dashed](/img/seistrace.png)

Calls with **the same arguments as an earlier call are dashed**. The summary counts them: that's the same work done again, which memoization would save. In `fib(5)` above, `fib(2)` alone is called three times.

## Details

- Java: any method with a body, static or not. Constructors and abstract methods can't be traced; you get a note if `@SeisTrace` is on one.
- Python: `@SeisTrace` or `@seis_trace`, on functions and methods. `self` isn't shown as an argument.
- You can trace several functions at once; their calls go in the same tree.
- Only the first 2000 calls are recorded.
- **Copy without Seis lines** removes the `@SeisTrace` lines.
