# Exercise 1 — Your First Loop

**Goal:** see with your own eyes that an agent is just `read / write / edit / bash` in a loop.

**Time:** ~15 min · solo

## Do this

Run pi from inside this folder:

```bash
cd ex1-first-loop
pi
```

1. Ask: **"Which tools do you have, and what does each do?"**
   → Note there are only ~4. That's the whole agent.

2. Ask: **"Create a file `haiku.md` with a haiku about agents, then read it back to me."**

3. Watch the terminal. Out loud, name each step as it happens:

   ```
   goal  →  choose next step  →  use a tool  →  observe result  →  continue / stop
   ```

   You should see: a `write` call, then a `read` call, then it stops.

4. Ask: **"Now run `node --version` and tell me the result."**
   → That's the `bash` tool. The agent didn't "know" the version — it ran a command and observed.

## The point

There is no magic. The model picks one action, the harness runs it, the result comes back as the
next observation. Everything else in this workshop is about making that loop **see the right things**
and **stop at the right time**.

## Reflect (30 seconds)

- Where did the model *decide* vs. where did the *harness act*?
- What would happen if a tool returned a wrong result? (Foreshadow: Exercise 3.)
