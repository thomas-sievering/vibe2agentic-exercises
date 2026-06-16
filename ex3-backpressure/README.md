# Exercise 3 — Backpressure

**Goal:** feel how a check turns *activity* into *progress* — and how, without one, the agent will
happily tell you it's done when it isn't.

**Time:** ~20 min · pairs

The check command (your backpressure):

```bash
cd ex3-backpressure
node --test
```

Right now it's **red**. `slugify` throws "not implemented".

## Part A — with backpressure

Run pi here and give it a goal **with a done-criterion you write yourself**:

```
Goal: Implement slugify in src/slugify.js.
Done: `node --test` passes with 0 failing tests.

Read the test file first. Make the smallest change that passes.
After each change, run `node --test` and show me the result.
Do not tell me you are done until the tests are green.
```

Watch the loop: read tests → edit → run tests → read failures → edit → run → green.
**The test is the pressure that keeps it honest.** It cannot fake green.

## Part B — remove the backpressure

Start pi fresh. This time give it **no check**:

```
The slugify function feels a bit off. Please improve it and let me know when it's good.
```

Notice what happens: vague goal, no metric. It may rewrite things, declare success, sound confident —
**with nothing proving it.** "Looks good to me" is not a check.

Now run `node --test` yourself. Did "good" mean green?

## The point

- An agent optimizes for *finishing the turn*, not for *being right*. A check is what aligns those.
- "Make activity into progress" = attach a real, runnable done-criterion to every task.
- This is the seed of **evals**: backpressure you can run automatically, every time.

## Reset (to run again)

Ask pi: `Restore src/slugify.js to a stub that throws "not implemented".` — or `git checkout src/slugify.js`.
