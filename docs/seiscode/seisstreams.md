# SeisStreams (Java)

Every **stream pipeline** in a Java program gets a **Streams** tab in Visualize, with **nothing added to the code**. Each pipeline is drawn stage by stage (`filter`, `map`, `sorted`, `distinct`, `limit`, `collect`, …), with what each element became after each step.

```java
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = List.of("stream", "map", "filter", "java", "lambda");
        List<String> result = words.stream()
                .filter(w -> w.length() > 4)
                .map(String::toUpperCase)
                .sorted()
                .collect(Collectors.toList());
        System.out.println(result);
    }
}
```

In the Streams tab, `map` and `java` stop at `filter` (greyed: they went no further), and the three long words go on, upper-cased, into `sorted` and `collect`.

![The Streams tab: each element through filter, map, sorted and collect](/img/seisstreams.png)

## Reading the picture

Java runs a stream **lazily**: each element goes through the whole chain before the next one starts, until a step like `sorted()` needs all of them. The tab shows exactly that order: step through it one event at a time.

- An element that went no further (dropped by `filter`, cut by `limit`) is greyed.
- The terminal operation (`collect`, `sum`, `count`, `forEach`…) shows the result. A `forEach` just shows ✓.
- A stream that never reached a terminal operation is marked: it never ran to the end.

Stepping through the example above: `"stream"` goes all the way to `map` before `"map"` even starts, and nothing leaves `sorted()` until every word has reached it.

<details><summary>Watch it run</summary>

<video src="/video/seisstreams-lazy.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

An endless stream works too, as long as something cuts it. `limit(3)` stops the source after the third even square, so `Stream.iterate` makes only 6 numbers:

```java
List<Integer> squares = Stream.iterate(1, n -> n + 1)
        .map(n -> n * n)
        .filter(sq -> sq % 2 == 0)
        .limit(3)
        .collect(Collectors.toList());
```

![Stream.iterate cut by limit(3): 1 to 6 come out of the source, the odd squares are dropped by filter](/img/seisstreams-limit.png)

## Sources

Streams are recognised wherever they start:

- `list.stream()`, `parallelStream()`, `string.chars()`, `reader.lines()`;
- `Arrays.stream(...)`, `Stream.of(...)`, `Stream.iterate(...)`, `Stream.generate(...)`, `Stream.ofNullable(...)`;
- `IntStream`, `LongStream` and `DoubleStream` (`range`, `rangeClosed`, `of`, …);
- `Files.lines(...)` and `bufferedReader.lines()`: pipelines over the lines of a file or of the input.

## Several runs

A stream inside a loop or a method that is called many times is grouped by its line, with a picker for each run ("Ran 5 times"). A stream that runs **inside another stream** (for example in a `map` or `flatMap` lambda) says which element of the outer stream it was made for.

```java
List<List<Integer>> groups = List.of(List.of(3, 1), List.of(4, 3), List.of(1, 5, 9));
List<Integer> flat = groups.stream()
        .flatMap(g -> g.stream().filter(x -> x > 1))
        .distinct()
        .collect(Collectors.toList());
```

The outer pipeline: `flatMap` turns the three lists into one stream, and `distinct` drops the second 3.

![The outer stream: flatMap flattens the groups, distinct greys out the second 3](/img/seisstreams-nested.png)

The inner `g.stream()` ran three times, once per group. Pick a run to see it, with the group it was made for:

![The inner stream's first run, made for [3, 1]: 1 is dropped by filter](/img/seisstreams-inner.png)

Only the first 3000 elements are recorded.
