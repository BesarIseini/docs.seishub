# Group and count with streams

`Collectors.groupingBy` is a one-liner that's hard to picture: which element went where, and what each group ended up as. SeisStreams draws it, with nothing added to the code.

## 1. The program

```java
import java.util.*;
import java.util.stream.*;

public class Main {
    record Student(String name, String city, int points) {}

    public static void main(String[] args) {
        List<Student> students = List.of(new Student("John", "Skopje", 80), new Student("Besar", "Tetovo", 95),
            new Student("Jane", "Skopje", 70), new Student("Eni", "Tetovo", 55), new Student("Fis", "Ohrid", 90));
        Map<String, List<String>> byCity = students.stream()
            .collect(Collectors.groupingBy(Student::city, Collectors.mapping(Student::name, Collectors.toList())));
        Map<Boolean, Long> passed = students.stream().collect(Collectors.partitioningBy(s -> s.points() >= 60, Collectors.counting()));
        Map<String, Integer> points = students.stream().filter(s -> s.points() > 60).collect(Collectors.toMap(Student::name, Student::points));
        String best = students.stream().filter(s -> s.city().equals("Ohrid")).max(Comparator.comparingInt(Student::points)).map(Student::name).orElse("nobody");
        System.out.println(byCity + " " + passed + " " + points + " " + best);
    }
}
```

## 2. groupingBy

Press **Visualize** and open the **Streams** tab: one pipeline per line, with a button for each. On the first one, step through with `→`:

- John comes out of the source, and the caption says `John goes into the group "Skopje"`: a box for Skopje appears with John in it;
- Besar starts a second box, Tetovo; Jane joins Skopje, and so on;
- at the end, each box shows what its group became: `= ["John", "Jane"]`, the names `mapping` made.

![Three boxes: Skopje, Tetovo and Ohrid](/img/seisstreams-groups.png)

Notice that the groups are filled **one element at a time**, in the order of the list, not group by group.

## 3. partitioningBy and toMap

The second pipeline splits the students into two boxes, `true` and `false`, and with `counting()` each box ends with a number: `= 4` and `= 1`.

The third has a `filter` first. Eni (55 points) is greyed at the filter and never reaches a box. The four others each get a box of their own, named by their name, ending with their points: `= 80`.

## 4. max and Optional

`max` doesn't give a student, it gives an **Optional**: maybe a student, maybe nothing. The last pipeline shows it step by step: `filter` keeps only Fis, `max` gives `Optional[Student…]`, `map` gives `Optional[Fis]`, and `orElse` gives `"Fis"`.

![filter, max, map and orElse, each with its value](/img/seisstreams-optional.png)

Change `"Ohrid"` to `"Bitola"` and Visualize again: nobody passes the filter, `max` gives a dashed **empty**, and `orElse("nobody")` steps in.

## Try next

- `groupingBy(Student::city, Collectors.averagingInt(Student::points))`: the boxes end with averages.
- `groupingBy(Student::city, TreeMap::new, Collectors.toList())`: the same groups, in sorted order in the result.
- Add a second student with the name John before `toMap`: it fails with Java's own `Duplicate key John` error, and the [Exceptions](../seiscode/exceptions) tab shows where.
