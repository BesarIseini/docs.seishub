# Question types

## Choosing and typing

| Type | How you answer | How it's marked |
|---|---|---|
| **Single choice** | Pick one option. | Right or wrong. Some questions take points off for a wrong pick. |
| **Multiple choice** | Pick every correct option. | Partial points for partly right answers. |
| **True/False** | True or false. | Right or wrong. |
| **Short text** | Type a word or a short phrase. | Case doesn't matter; some questions allow a typo or two. |
| **Long text** | Write a longer answer. | You compare it with the model answer. |
| **Numeric** | Type a number. | Within the question's tolerance. Fractions like `3/8` work too. |
| **Fill in the blanks** | Type into blanks or choose from drop-downs in a text. | Per blank. |
| **Ordering** | Drag the items into the right order. | Per position. |
| **Drag and drop** | Drag words from a bank into the slots. | Per slot. |
| **Image hotspot** | Drag labels onto places in a picture. | Per hotspot. |
| **Code completion** | Fill the gaps in a piece of code. | Per gap. |
| **Group** | Several questions about one shared scenario. | The sum of its parts. |

## Tasks

**Code problem.** A whole program, checked by the problem's tests; your points are the share of tests passed. Passing all of them also marks the problem solved on the Code page. See [Code problems](./code-problems).

**Web page** (Client-Side Internet Programming). Write the whole page in one HTML file with its CSS and JavaScript, as at the exam. **Preview** shows it; **Check** runs the tests in your browser, using the page like a person would: filling fields, clicking buttons, waiting for data and animations. Things tests can't judge (how it looks) you tick yourself.

**Draw a diagram** (OOAID). Draw it in [draw.io](https://app.diagrams.net) and upload the `.drawio` file, or draw on paper. Then compare with the model solution and tick the checklist. With an uploaded file, the site pre-ticks what it finds. This check is experimental and can be wrong both ways, so fix the ticks yourself.

**Solve on paper** (mostly Mathematics 3). Work it out as at the exam, type your final numbers (checked automatically), then open the solution and tick the rubric. Some tasks have an **R panel** where you write and run R, as the exam asks.

**Algorithm by hand** (artificial intelligence). Run a search on a graph, solve a game tree or a constraint problem, and answer by clicking the drawing.

![A* on a graph: the nodes are numbered in the order they were clicked](/img/algorithm-search.png)

- The box on top says which rules decide ties. Books differ here, so read it first.
- When several things are asked, **Answer on the drawing** chooses which one your clicks go to.
- You get part of the points for the first nodes of an order that are right, for each right value in a tree, and for each right domain. The rest is right or wrong.
- **Step by step** shows the whole run: the frontier after every step, what alpha-beta cut and why, or which constraint removed each value. In Practice it appears after **Check**, in an exam in the review.

**Information** (shown as **i**): text, data or rules for the next questions. Nothing to answer.

## Randomised questions

Many math and statistics questions draw **new numbers on every attempt**, so you can't memorise answers. The explanation always uses the numbers you got.

## Explanations

Explanations follow the same layout: **What's asked**, the **Formula** or idea, the **Numbers** or **Steps**, the **Answer**, and **Watch out** for the usual mistake. On choice questions, each option says why it is right or wrong. On numeric questions, typical wrong results get their own note ("That's the average case, not the worst.").
