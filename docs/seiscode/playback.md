# Stepping and playback

Every Visualize tab with steps (Snapshots, Simulate and Calls) has the same controls.

## Moving through the steps

| Control | Keys | What it does |
|---|---|---|
| the slider | | drag to any step; **hover** it to see the step's number and caption before you jump |
| ⇤ ◀ ▶ ⇥ | `←` `→` `Home` `End` | first, previous, next, last step |
| « » | `Shift+←` `Shift+→` | the previous or next step where **something changed**, skipping steps that look the same |
| ⏵ and the speed | `Space` | play and pause, at 0.5× to 4× |

Click the drawing first so the keys go to it. « » are useful in long loops where many snapshots are the same: a `show` before and after a line that changed nothing, or a search that walks without moving anything.

## Your code next to the drawing

The **Code** button shows your program next to the drawing, with **the line of this step marked**. For a snapshot, that's the line of the `show` call. For a SeisTrace step, it's the line where the call was made (in C++, the `SEIS_TRACE` line). It is on by default and SeisHub remembers if you turn it off.

- Next to each line, `×n` is how many steps were taken there. A `show` inside a loop says `×5`.
- **Click a line** to go to the next step taken there, and click it again for the one after. After the last one it goes back to the first. A line with no steps flashes.

The Simulate tab always shows the course's code instead, with the line running in the algorithm marked.

![Binary search: the step's line marked in the code, ×3 next to the show in the loop](/img/seisviz-range.png)

## Looking inside an object

**Click any object** in a drawing (a node, a list node, an object's box, an array) to open it in the **inspector** over the top right of the drawing. It works in Snapshots and Simulate.

- It lists the object's **fields** (the cells of an array or list, the entries of a map) with their values, including the ones the drawing leaves out or shortens.
- A field that holds an object is a **link**: click it to go inside. The breadcrumb at the top (`Subject "APS" › students › left`) takes you back.
- It **follows the object** as you step. Fields that changed since the previous step are highlighted. If the object doesn't exist yet (or anymore) at that step, it says so.
- The object is ringed in the drawing.
- `Esc` or **×** closes it. While presenting, the first `Esc` closes the inspector and the second ends presenting.

![The inspector on a student node, ringed in the drawing](/img/inspector.png)

## Saving a picture

**SVG** and **PNG** save the current drawing as a file, named like `seishub-snapshots-3.png`:

- **SVG** can be scaled to any size and edited in Inkscape or Figma. It has its colours built in, so it looks the same outside SeisHub.
- **PNG** is an image at twice the screen size, good for slides, notes or Discord.

The light or dark theme you're using is kept in the file.

## Present

**⛶ Present**, at the top of a Visualize result, fills the screen with the drawing at a bigger size, for a projector or a call where you share your screen. The tabs and controls stay available.

- `Space` plays and pauses, and the arrow keys step.
- `Esc` or **Exit** ends it.

## Recursion trees

In the Calls tab of [SeisTrace](./seistrace), clicking a call opens it in the inspector, where you can fold what it called. See [Folding](./seistrace#folding).
