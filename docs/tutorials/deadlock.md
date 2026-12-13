# Find a deadlock

Three philosophers sit at a round table with one fork between each pair. Each takes the fork on the left, then the one on the right, and eats. Sometimes they all take their left fork at the same moment, and then they wait for each other forever: a **deadlock**. SeisThreads shows it without any extra code.

## 1. The program

```java
import java.util.concurrent.Semaphore;

public class Main {
    static final int N = 3;
    static Semaphore[] forks = new Semaphore[N];

    public static void main(String[] args) {
        for (int i = 0; i < N; i++) forks[i] = new Semaphore(1);
        for (int i = 0; i < N; i++) {
            final int id = i;
            new Thread(() -> {
                try {
                    int left = id, right = (id + 1) % N;
                    forks[left].acquire();
                    Thread.sleep(50);
                    forks[right].acquire();
                    SeisThreads.mark("eating");
                    forks[right].release();
                    forks[left].release();
                } catch (InterruptedException e) { }
            }, "philosopher " + i).start();
        }
    }
}
```

The `Thread.sleep(50)` between the two forks makes the bad timing happen every time, so you can see it.

## 2. Visualize

Press **Visualize**. The program never ends, so it is stopped at the time limit, and the **Threads** tab shows why:

![Three philosophers each holding one fork and waiting for the next](/img/deadlock.png)

- Each philosopher's lane shows them taking their left fork (`forks[0]`, `forks[1]`, `forks[2]`), then a red bar: waiting for the right one.
- Under the lanes, every fork's permits went to 0, and nothing ever releases one.
- Below the picture, the tab lists the threads still waiting when the program was stopped, each waiting for a fork another one holds: a cycle, which is a deadlock.

## 3. Fix it

A classic fix: every philosopher takes the **lower-numbered** fork first. Replace the line with `left` and `right`:

```java
int left = Math.min(id, (id + 1) % N), right = Math.max(id, (id + 1) % N);
```

Visualize again. Philosopher 2 now reaches for fork 0 first, the cycle is broken, and every lane ends with an **eating** marker (from `SeisThreads.mark("eating")`).

## Try next

- Turn on **Real time** to see how long each thread waited.
- Replace the semaphores with `ReentrantLock` and `tryLock(100, TimeUnit.MILLISECONDS)`: the failed tries show up in the lanes.
- Python: `threading.Semaphore` and `threading.Thread` are recorded the same way.
