# Exceptions

Every exception your program throws gets an **Exceptions** tab in Visualize, in Java and Python, with **nothing added to the code**. The ones you catch are there too, so you can see what a `try`/`catch` actually did.

```java
import java.util.*;

public class Main {
    static int parse(String s) {
        return Integer.parseInt(s.trim());
    }

    static int average(List<String> marks) {
        int sum = 0;
        for (String m : marks) {
            try {
                sum += parse(m);
            } catch (NumberFormatException e) {
                System.out.println("skipping " + m);
            }
        }
        return sum / (marks.size() - 3);
    }

    public static void main(String[] args) {
        System.out.println(average(List.of("8", "x", "10")));
    }
}
```

![The Exceptions tab: NumberFormatException thrown inside Integer.parseInt, leaving parse without finishing, caught in average](/img/exceptions.png)

## Reading the picture

Each step is one exception, in the order they happened. It's drawn as the path it took, top to bottom:

- **red** at the top: where it was thrown. If that was inside Java (or a library), the last Java method is shown, like `Integer.parseInt`, and then the line of your code that called it;
- **dashed**: the methods it went through, each left **without finishing** (the rest of `parse` never ran);
- **green** at the bottom: the method whose `catch` (Python `except`) caught it, with the catch's line;
- or **not caught: the program stops**, when nothing caught it. In another thread it says which thread stopped.

Over the picture: its type and message. Under it: `caused by …` for an exception with a cause (`new RuntimeException("…", e)`), and the full class name. The summary under the tab counts them and names the first one that wasn't caught.

An exception that's caught and **thrown on** (`catch (E e) { …; throw e; }`) appears again as a new step that says it's the same exception as the earlier one.

Like the other tabs, it has the [playback controls](./playback): your code with the line marked, the output printed up to that exception, and SVG/PNG export.

## Details

- Java: everything a `catch` catches, in any method or thread, and everything that ends the program or a thread. A `catch (Exception _)` without a name isn't followed.
- Python: everything an `except` catches and everything uncaught, threads included (it uses Python 3.12's monitoring, which the runner has).
- Exceptions inside a `toString`, `equals` or `hashCode` that a drawing or a check calls aren't recorded.
- Only the first 200 exceptions are recorded.
- **Run** and **Check** print a crash the way Java and Python always do. Nothing changes there.
