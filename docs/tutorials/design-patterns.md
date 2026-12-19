# Is it a Strategy or a State?

Strategy and State are drawn the same way in UML: a context holding an interface with several implementations. What makes them different is **who changes the object**. The Class diagram shows which one your code looks like, and says when it can't tell.

## 1. The program

```java
public class Main {
    interface Mode { int volume(Phone phone, int level); }
    static class Quiet implements Mode { public int volume(Phone phone, int level) { return level / 2; } }
    static class Loud implements Mode { public int volume(Phone phone, int level) { return level * 2; } }

    static class Phone {
        private Mode mode = new Quiet();
        void setMode(Mode mode) { this.mode = mode; }
        int ring(int level) { return mode.volume(this, level); }
    }

    public static void main(String[] args) {
        Phone phone = new Phone();
        System.out.println(phone.ring(10));
        phone.setMode(new Loud());
        System.out.println(phone.ring(10));
    }
}
```

## 2. Class diagram

Press **Class diagram**. Every class is labelled **Strategy or State**: `Phone` is the context, `Mode` the strategy / state, `Quiet` and `Loud` its kinds. The explanation under the diagram says what would decide it.

The code really is in between: the modes get the `Phone` passed in (like states), but they never change it, and `main` switches the mode from outside (like a strategy).

## 3. Make it a Strategy

A strategy is **chosen from outside** and doesn't know its context. Take the `Phone` out of `volume`:

```java
interface Mode { int volume(int level); }
static class Quiet implements Mode { public int volume(int level) { return level / 2; } }
static class Loud implements Mode { public int volume(int level) { return level * 2; } }
// in Phone:
int ring(int level) { return mode.volume(level); }
```

Class diagram again: now it's **Strategy**, `Quiet` and `Loud` are concrete strategies, and the explanation says "chosen from outside".

## 4. Make it a State

A state **moves its context to the next state itself**. Go back to step 1 and let each mode switch the phone:

```java
static class Quiet implements Mode {
    public int volume(Phone phone, int level) { phone.setMode(new Loud()); return level / 2; }
}
static class Loud implements Mode {
    public int volume(Phone phone, int level) { phone.setMode(new Quiet()); return level * 2; }
}
```

Class diagram: **State**, with `Quiet` and `Loud` as concrete states, because each one creates the other and hands it to the phone.

## Try next

- Write a `Coffee` interface, an `Espresso`, and a `Milk` that holds another `Coffee` and adds to its price: **Decorator or Proxy**. Add a `Sugar` like it, and it becomes **Decorator**. Make a wrapper that creates its real object itself, and it's **Proxy**.
- Look at your own lab solutions: the labels show which patterns they already use.
- The labels are a guess from the shape of the code. See [Design patterns](../seiscode/class-diagram#design-patterns) for what each one looks for.
