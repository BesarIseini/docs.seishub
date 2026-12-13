# Content blocks reference

`content` adds up to 10 blocks under a question's text. The same blocks make up the `solution` of a [written task](./tasks#written).

| Block | Fields |
|---|---|
| `text` | `text` (*text*). With Markdown on, a paragraph, list or table. |
| `code` | `code`, `language` (`c`, `cpp`, `java`, `python`, `r`, `javascript`, `html`, `css`, `sql`…). R code gets **Run** and **Open in the R console**. |
| `table` | `table`: an HTML `<table>` (per language if needed). Plain table tags only. |
| `math` | `tex`: one big equation in LaTeX, without `$`; `caption`. |
| `chart` | `chart` (below), `caption`. |
| `image` | `src` (an address, per language if the picture has text), `alt`, `caption`. |
| `video`, `audio` | `src`, `caption`. |
| `drawio` | `xml`: a draw.io diagram (the `.drawio` file's text, or `<mxGraphModel>`), `page` (name or number), `caption`. Drawn by the site. |

```json
"content": [
  {"type": "code", "language": "java", "code": "int[] a = {5, 3, 8};\nArrays.sort(a);"},
  {"type": "math", "tex": "T(n) = 2T(n/2) + O(n)"},
  {"type": "table", "table": {"en": "<table><tr><th>n</th><th>time</th></tr><tr><td>1000</td><td>3 ms</td></tr></table>"}}
]
```

## Charts

Charts are drawn by the site from data in the quiz. All texts can be per language.

### bar and line

```json
{"type": "chart", "chart": {
  "kind": "bar",
  "labels": ["2022", "2023", "2024"],
  "series": [{"name": "Passed", "values": [40, 52, 61]}, {"name": "Failed", "values": [20, 18, 11]}],
  "xLabel": "Year", "yLabel": "Students"
}}
```

Up to 100 labels and 6 series, each with one value per label.

### pie

```json
{"type": "chart", "chart": {"kind": "pie", "labels": ["A", "B", "C"], "values": [50, 30, 20]}}
```

### scatter

```json
{"type": "chart", "chart": {"kind": "scatter", "series": [{"name": "Sample", "points": [[1, 2.1], [2, 3.9], [3, 6.2]]}], "xLabel": "x", "yLabel": "y"}}
```

### function

Up to 4 formulas in `x`, between `xMin` and `xMax` (`yMin`/`yMax` optional):

```json
{"type": "chart", "chart": {"kind": "function", "functions": [{"expr": "x^2 - 2x + 1", "name": "f"}, {"expr": "sin(x)"}], "xMin": -2, "xMax": 4}}
```

### distribution

A distribution's density (or probabilities) or distribution function, with R's parameters in R's order:

| `dist` | `params` |
|---|---|
| `norm` | mean, sd |
| `t`, `chisq`, `exp` | df / rate |
| `f` | df1, df2 |
| `unif` | min, max |
| `gamma` | shape, rate |
| `binom`, `nbinom` | size, prob |
| `pois` | lambda |
| `geom` | prob |
| `hyper` | m, n, k |

`show`: `density` (default) or `cdf`. `shade`: up to two intervals `{"from", "to"}` (a missing end means −∞ or +∞), e.g. a test's critical region. Parameters and limits can be [formulas](../randomised) (`"=n"`).

```json
{"type": "chart", "chart": {"kind": "distribution", "dist": "t", "params": [15], "shade": [{"from": 1.753}], "xMin": -4, "xMax": 4}, "caption": {"en": "Critical region of the one-sided t test"}}
```
