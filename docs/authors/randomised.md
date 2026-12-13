# Randomised questions

::: v-pre

A randomised question draws **new numbers on every attempt**, so students can't memorise the answer. Use them for every computational task in math and statistics.

## Variables

Add `vars` to a question (or to a group; its parts share the group's variables):

```json
"vars": {
  "n":   {"from": 10, "to": 30},
  "p":   {"from": 0.1, "to": 0.9, "step": 0.1},
  "pA":  {"pick": [0.02, 0.03, 0.05]},
  "row": {"pick": [[1, 2, 3], [2, 4, 1]]},
  "x":   "round(rnorm(21, 70, 4))",
  "q":   "1 - p"
}
```

- `{"from", "to", "step"}`: one value of the range (step 1 when left out).
- `{"pick": [...]}`: one of the values; a value may be a list of numbers that belong together.
- A string is a **formula in R syntax** of the other variables. It may draw random data.

`"where": ["pB < 1", "n * p > 5"]` draws again until every condition holds. Use it to avoid division by zero, impossible probabilities or answers that are too easy.

## Using the numbers

In any text of the question (also options and explanations):

| Write | Shows |
|---|---|
| `{=n}` | the value of `n` |
| `{=pbinom(2, n, p)#3}` | a formula, rounded to 3 decimals |
| `{=x}` | a whole vector: `68, 65, 72` |
| `{?abs(t) > tc\|so H₀ is rejected\|so H₀ is not rejected}` | words that depend on the numbers |

Inside LaTeX braces add an extra pair: `$V_{{=n}}$`, `$\frac{{=a}}{{=b}}$`.

Answers, number blanks, tolerances and traps can be formulas starting with `=`:

```json
{
  "type": "numeric",
  "question": {"en": "Bubble sort without the early exit sorts {=n} elements. How many comparisons does it make?"},
  "points": 1,
  "vars": {"n": {"from": 5, "to": 12}},
  "answer": "=n*(n-1)/2",
  "tolerance": {"type": "strict"},
  "traps": [{"answer": "=(n-1)^2", "note": {"en": "Every pass would compare all n − 1 pairs. The passes get shorter."}}]
}
```

## Functions

`+ - * / ^`, `choose`, `factorial`, `sqrt`, `exp`, `log`, `abs`, `round(x, 2)`, `ceiling`, `floor`, `sum`, `mean`, `sd`, `var`, `median`, `max`, `min`, `length`, `quantile(x, p, type = 2)`, `c()`, `seq`, `rep`, `ifelse`, the d/p/q functions of `binom`, `pois`, `geom`, `nbinom`, `hyper`, `norm`, `exp`, `unif`, `gamma`, `chisq`, `t`, `f` (`lower.tail = FALSE` works), and `rnorm`, `runif`, `rexp`, `rbinom`, `rpois`, `sample`. Vectors index from 1.

## Checks

The validator draws every randomised question many times: every draw must give finite numbers and valid answers, and no trap may equal the right answer. Make tolerances accept honest rounding: absolute 0.001 when the task says 3 decimals, a little more when values are read from a table.

## Mathematics 3 conventions

F(x) = P{X < x} (strict); the sample variance S² divides by n − 1; critical values have α to their right (z_α, t_α,n, χ²_α,n); standardise with the standard deviation, not the variance.

:::
