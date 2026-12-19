# Class diagram

The **Class diagram** button (next to Visualize, for Java and Python) draws a **UML class diagram of your code**. Your program isn't run: the classes are read from the code.

It shows:

- every class, abstract class, interface, enum and record, with its **fields** and **methods** (parameters and types);
- **inheritance**: a hollow triangle for `extends`, dashed for `implements`;
- **associations**: an open arrow for a field that holds another of your classes, labelled with the field's name; `*` when it holds many (a list, an array, a map), `0..1` for one or none;
- visibility: `+` public, `-` private, `#` protected, `~` package; **static** members underlined, *abstract* ones in italics.

Classes are laid out in layers, parents above children. Click a class to find it in your code.

![A class diagram: an interface, an abstract class, two subclasses and associations](/img/class-diagram.png)

## Design patterns

When your classes look like a **design pattern**, the diagram says so. Each class in it gets a line under its name, like `≈ Strategy · context` or `≈ Decorator · concrete component`, and the list under the diagram explains each match with your own class and field names. **Point at an entry** to mark its classes in the diagram. The **Patterns** button shows or hides it all. It only appears when something matched.

![An Observer: Agency keeps a list of Listeners, adds them with subscribe() and tells them all; Phone and Mail are concrete observers](/img/class-diagram-patterns.png)

It looks for:

| Pattern | What makes code look like it |
|---|---|
| Singleton | a static field of the class's own type, and a private constructor or a static method that hands it out (an enum with one `INSTANCE` too) |
| Builder | two or more methods that return the builder itself (`return this`), and a `build()` that makes another class |
| Prototype | `clone()` or `copy()` returning its own type, or `Cloneable` |
| Factory Method | an abstract method that subclasses override, each making a different product |
| Simple Factory | one method that picks which of several classes to make (not Factory Method: no subclasses decide) |
| Abstract Factory | an abstract type with two or more such methods for different products, and two or more factories |
| Adapter | a class used as one type that does the work by calling a different method on an unrelated object it holds |
| Decorator | a class that is a T and wraps another T, with several such wrappers |
| Proxy | a class that is a T and stands in for a real T that it creates itself (lazily, for example) |
| Composite | a class that is a T and holds many T |
| Strategy | a class that does part of its work through a field whose type has several implementations, chosen from outside |
| State | the same, but the implementations switch the context to another state themselves |
| Observer | a class that keeps many listeners, adds them with `add…`/`subscribe`/`register`, and calls them all in a loop |
| Command | an interface with one action (`execute`, `undo`…), several implementations, and a class that keeps and runs them |
| Template Method | a method of an abstract class that calls its abstract steps, which subclasses fill in |
| Iterator | your own `hasNext()`/`next()` (or `__next__`), and what hands it out |
| Visitor | a `visit` method per kind of element, and elements with `accept(visitor)` |

When the classes can't tell two patterns apart, the label says both: **Strategy or State** (do the objects swap themselves, or is one chosen from outside?) and **Decorator or Proxy** (does the wrapper add behaviour, or control access?). The explanation tells you what decides it.

It's a **guess from how the classes are built**: what extends what, which fields hold what, and what the methods call and create. Nothing is run. Code can look like a pattern without being meant as one, and a pattern written unusually can be missed, so check it against what the pattern is for. Facade and Mediator aren't looked for: almost any code would look like them. In Python, type hints help: without them, fields that hold objects of your classes are only known from what is assigned to them.

A tutorial: [Is it a Strategy or a State?](../tutorials/design-patterns)

## Download for draw.io

**Download .drawio** saves the diagram as a draw.io file. Open it in [draw.io](https://app.diagrams.net) to move things around, edit them, or export a picture. The pattern labels are kept when **Patterns** is on. This is handy for OOP and NP tasks that ask for a class diagram of your solution.

## Java

The code is compiled first, so it has to compile. Classes, interfaces, enums and records in your file are drawn, nested ones included. Types are shown the way you wrote them, e.g. `List<Student>`.

Interfaces, enums and records get their stereotype, and the interfaces a class implements from outside your code (like `Comparable<Figure>`) are listed under its name:

![A Java class diagram: an interface, an enum, a record, an abstract class with two subclasses, and a Canvas holding many figures](/img/class-diagram-enum.png)

## Python

The code is read without running it:

- fields come from class attributes and the `self.x = …` assignments in your methods; their types from annotations (`self.items: list[Item] = []`) or from what is assigned;
- names starting with `_` are protected and with `__` private;
- `@staticmethod` and `@classmethod` methods are static;
- classes based on `Enum` are enums and on `Protocol` interfaces; classes based on `ABC` or with `@abstractmethod` methods are abstract.

![A Python class diagram: an abstract Person based on ABC, Student and Teacher, an Enum, and a Course holding many students](/img/class-diagram-python.png)
