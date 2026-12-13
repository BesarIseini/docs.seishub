# Recursion and memoization

Plain recursive Fibonacci is the classic slow recursion: it solves the same small problems again and again. SeisTrace shows every call as a tree, so you can see exactly how much work is repeated, and what memoization saves.

## 1. The program

```python
@SeisTrace
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

memo = {}

@SeisTrace
def fib_memo(n):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print(fib(6), fib_memo(6))
```

Both functions are decorated with `@SeisTrace`, so Visualize records every call of each.

## 2. Visualize

Press **Visualize** and open the **Calls** tab.

- `fib(6)` makes **25 calls**. Most of them are **dashed**: a call with the same argument as an earlier one. The summary under the tree counts them.
- `fib_memo(6)` makes **11 calls** and none is repeated work: once `memo[n]` is filled in, the call returns at once.

![fib(5) in the Calls tab: repeated calls are dashed](/img/seistrace.png)

Step through the calls one at a time. The tinted boxes are the **call stack** at that moment: how deep the recursion is. Fibonacci goes as deep as n, but it's the width of the tree that makes it slow: it doubles with each level.

## 3. The rule

Whenever the tree has dashed calls, you are solving the same subproblem twice. Store the answer (a dictionary, an array) and look it up first: that's memoization, and the step from recursion to dynamic programming.

## Try next

- Trace `binomial(n, k) = binomial(n - 1, k - 1) + binomial(n - 1, k)` and memoize it.
- In Java, `@SeisTrace` on a static method works the same; trace a recursive BST insert and see one call per level.
