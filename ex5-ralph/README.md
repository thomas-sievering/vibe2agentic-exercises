# Exercise 5 — The Ralph Loop (capstone)

**Goal:** put it all together. A small autonomous loop that works a task list down on its own —
because it has **constraints**, a **metric**, and a **short loop**. This is agentic engineering in one folder.

**Time:** ~45 min · pairs

## The pieces (read them first)

- `TODO.md` — the state. Three small tasks, unchecked.
- `test/tasks.test.js` — the metric. `node --test` is the only judge of "done".
- `PROMPT.md` — the policy. One item per iteration, run the check, tick the box, stop.
- `src/tasks.js` — the surface the agent may change (plus TODO.md). Nothing else.
- `ralph.sh` / `ralph.ps1` — the driver that runs pi over and over until the list is clean.

This is the whole idea from `program.md`-style autoresearch, shrunk to a kata: **constrained action
space + objective metric + fixed loop**. The intelligence is in the loop design, not a clever prompt.

## Run it

First, by hand (so you see one turn): run pi, paste `PROMPT.md`, watch it do exactly one item.

Then let it run itself:

```bash
# macOS / Linux
cd ex5-ralph && bash ralph.sh

# Windows
cd ex5-ralph; ./ralph.ps1
```

> ⚠️ The scripts call `pi -p "<prompt>"` as a placeholder. **Check the headless/prompt flag for your
> pi version** and fix the one marked line. If unsure, just run pi by hand 3 times — same lesson.

When it finishes you should see all boxes checked and `node --test` green.

## Now break it on purpose (the real lesson)

Try each and watch what happens:

1. **Remove the metric** — tell it "just implement the tasks, no need to run tests." Does it still
   converge? Can you trust the result?
2. **Widen the surface** — let it edit the test file too. Watch it "pass" by changing the test.
3. **Loosen the loop** — tell it to "do all three at once." More mistakes, harder to see where it broke.

## The point

A good agent is not a smarter model — it's a **tighter loop**:

- **Constraints** (only src/tasks.js + TODO.md) keep it from wandering.
- **A metric** (node --test) makes progress real, not claimed.
- **A short loop** (one item per turn) keeps every step reviewable.

Take this folder home, swap in your own TODO + tests, and you have a Ralph loop for real work.

## Reset

`git checkout src/tasks.js TODO.md` — back to stubs and unchecked boxes.
