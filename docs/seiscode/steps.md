# Steps (Python)

For Python, Visualize also records **every line your program runs**, without anything added to the code. The **Steps** tab plays them back:

- each step is the line **about to run**, highlighted in your code;
- next to it, the variables of **every function call** at that moment, so you see the call stack of a recursion;
- what changed since the previous step is highlighted, and a step where a function returns shows what it returned;
- the output printed so far is under it, and what is printed later is greyed out.

This is the closest thing to stepping through the program in a debugger. It works on any Python program, even one without `SeisViz.show` calls.

```python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

print(gcd(48, 18))
```

Press Visualize and step through: `a` and `b` change on each round of the loop until `b` is 0.

![The Steps tab: the variables of gcd() at step 7](/img/steps.png)

Only the first **1000 lines** are recorded; the rest of the program runs without steps. For a long program, pass the interesting values to [SeisViz.show](./seisviz) instead.
