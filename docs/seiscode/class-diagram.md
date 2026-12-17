# Class diagram

The **Class diagram** button (next to Visualize, for Java and Python) draws a **UML class diagram of your code**. Your program isn't run: the classes are read from the code.

It shows:

- every class, abstract class, interface, enum and record, with its **fields** and **methods** (parameters and types);
- **inheritance**: a hollow triangle for `extends`, dashed for `implements`;
- **associations**: an open arrow for a field that holds another of your classes, labelled with the field's name; `*` when it holds many (a list, an array, a map), `0..1` for one or none;
- visibility: `+` public, `-` private, `#` protected, `~` package; **static** members underlined, *abstract* ones in italics.

Classes are laid out in layers, parents above children. Click a class to find it in your code.

![A class diagram: an interface, an abstract class, two subclasses and associations](/img/class-diagram.png)

## Download for draw.io

**Download .drawio** saves the diagram as a draw.io file. Open it in [draw.io](https://app.diagrams.net) to move things around, edit them, or export a picture. This is handy for OOP and NP tasks that ask for a class diagram of your solution.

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
