# R console

Mathematics 3 uses R. SeisHub runs R on its server, so you don't need RStudio to practise.

## The R console

Run any R code and see the output and plots, like in RStudio. **Ctrl+Enter** runs the code. Each run gets up to 5 seconds, 256 MB and 4 plots. Nothing is saved on the server; your code stays in your browser.

Available: base R, `stats`, `stats4` (`mle`) and `BSDA` (`z.test`). There is no network, so `install.packages()` does nothing.

R code blocks in quizzes have a **Run** button and an **Open in the R console** link.

## Copying exam answers

**Copy as exam answer** copies your code with the output of each command under it as comments, the way the exam asks for R answers. **Copy output** copies only the output.

## R problems with checks

Some R problems aren't graded by output but by **checks** on the variables your code makes:

- **has the right value:** a variable (or expression) equals the reference solution's, up to a small tolerance;
- a condition that must be true (its expression isn't shown);
- **draws at least n plots**.

Use the variable names from the task. Random numbers are the same on every run (a fixed seed), so `rnorm` gives you the same data as the solution.

## R in tasks solved on paper

Some exam-style tasks have an **R panel**: write and run R inside the question, type the numbers it prints into the results, and tick the rubric for the rest.
