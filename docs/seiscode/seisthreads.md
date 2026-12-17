# SeisThreads

A program with threads gets a **Threads** tab in Visualize, with **nothing added to the code**. It shows one lane per thread and one column per event, in the order they happened:

- a thread starting, finishing, and waiting for another one (`join`);
- asking for, getting and releasing a **semaphore** or **lock**, with the free permits after each change;
- putting into and taking from a **blocking queue**, with its size;
- giving tasks to a **thread pool**, the tasks starting and finishing, and waiting for a task's result;
- a red bar while a thread is **waiting**.

If threads are still waiting when the program ends or is stopped, the tab names them. When each waits for something another one holds, that's a **deadlock**.

**Real time** places the events where they happened in time instead of one column each, so you see how long things took and what ran at the same time.

## What is recorded

| | Java | Python |
|---|---|---|
| Threads | `new Thread(...)`, classes that extend `Thread`, `start()`, `join()` | `threading.Thread`, `start()`, `join()` |
| Semaphores | `Semaphore` (`acquire`, `tryAcquire`, `release`) | `threading.Semaphore`, `BoundedSemaphore` |
| Locks | `ReentrantLock` (`lock`, `tryLock`, also with a timeout, `unlock`) | `threading.Lock` (also with `with`) |
| Queues | `LinkedBlockingQueue`, `ArrayBlockingQueue` (`put`, `take`, `offer`, `poll`) | `queue.Queue` (`put`, `get`) |
| Pools | `Executors.newFixedThreadPool(...)` and the other `Executors` pools, `ThreadPoolExecutor`; `submit`, `Future.get`, `invokeAll`, `awaitTermination` | `concurrent.futures.ThreadPoolExecutor` (`submit`, `result()`) |

Semaphores, locks and queues are named after the variable they're stored in (`mutex`, `forks[2]`).

## Markers

`SeisThreads.mark("text")` puts a marker with that text on the current thread's lane, e.g. `SeisThreads.mark("eating")`. It does nothing on Run and Check, and **Copy without Seis lines** removes it.

## Example: two threads and a semaphore

```java
import java.util.concurrent.Semaphore;

public class Main {
    static Semaphore mutex = new Semaphore(1);
    static int counter = 0;

    public static void main(String[] args) throws InterruptedException {
        Runnable work = () -> {
            for (int i = 0; i < 3; i++) {
                try {
                    mutex.acquire();
                    counter++;
                    SeisThreads.mark("counter = " + counter);
                    mutex.release();
                } catch (InterruptedException e) {
                    return;
                }
            }
        };
        Thread a = new Thread(work), b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(counter);
    }
}
```

The Threads tab shows `main` starting both threads and waiting for each, and the two threads taking turns on `mutex`.

![The Threads tab: two threads taking turns on a semaphore, main waiting for both](/img/seisthreads.png)

## Example: a producer and a consumer

A blocking queue with room for 2: the producer waits (red) when the queue is full, and `main` waits for both threads with `join`. The numbers under the lanes are the queue's size after each `put` and `take`.

```java
BlockingQueue<Integer> buffer = new ArrayBlockingQueue<>(2);
Thread producer = new Thread(() -> {
    try {
        for (int i = 1; i <= 4; i++) {
            buffer.put(i);
            SeisThreads.mark("made " + i);
        }
    } catch (InterruptedException e) { }
}, "producer");
Thread consumer = new Thread(() -> {
    try {
        for (int i = 1; i <= 4; i++) {
            Thread.sleep(30);
            int x = buffer.take();
            SeisThreads.mark("used " + x);
        }
    } catch (InterruptedException e) { }
}, "consumer");
producer.start();
consumer.start();
producer.join();
consumer.join();
```

![A producer and a consumer on a blocking queue of 2: the producer waits while the queue is full](/img/seisthreads-queue.png)

<details><summary>Watch it run</summary>

<video src="/video/seisthreads-queue.mp4" controls muted loop playsinline style="width: 100%"></video>

</details>

With **Real time** on, the same run is drawn on a time axis. The consumer's `sleep(30)` sets the pace, and the producer spends most of its time waiting for room:

![The same run in real time: the producer's long waits, main waiting for both](/img/seisthreads-realtime.png)

## Example: a thread pool

Four tasks given to a pool of 2 threads. Each task is a bar on the thread that ran it, and `main` waits on `f.get()` for each result in turn:

```java
ExecutorService pool = Executors.newFixedThreadPool(2);
List<Future<Integer>> results = new ArrayList<>();
for (int x = 1; x <= 4; x++) {
    int v = x;
    results.add(pool.submit(() -> slowSquare(v)));
}
int sum = 0;
for (Future<Integer> f : results) sum += f.get();
pool.shutdown();
```

![A fixed pool of 2 threads running tasks 1 to 4, main waiting for each result](/img/seisthreads-pool.png)

Only the first 4000 events are recorded.
