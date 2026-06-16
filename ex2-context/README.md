# Exercise 2 — Context Rot & Clean Restart

**Goal:** feel the dumb zone, then feel how much better a small, clean context works.

**Time:** ~20 min · pairs

## Part A — poison the context

Run pi in this folder:

```bash
cd ex2-context
pi
```

1. Tell it: **"Read `server.log` and summarize what the system did."**
2. Then: **"Also read every file in this folder and keep all of it in mind."**
3. Pile on noise — paste the log again, ask 3–4 vague follow-ups ("anything else?", "are you sure?",
   "what else could be relevant?").
4. Now ask the **precise question**:

   > In `server.log`, what is the exact error code on the line about the payment timeout,
   > and which user id triggered it?

Watch the answer get **broad, confident, and vague**. It may hedge, miss the line, or invent. That is
**context rot** — the signal you need is buried under noise.

## Part B — clean restart

1. **Quit pi.** Start it fresh (new session = empty working memory).
2. Copy `HANDOFF.template.md` to `HANDOFF.md` and fill in **only** what matters:
   the goal, the one relevant file, and how to check the answer.
3. Start pi and say: **"Read `HANDOFF.md` and do exactly what it says — nothing else first."**
4. Ask the **same precise question**.

## Compare

- Which answer was correct / faster / more precise?
- What did you *leave out* in the handoff — and why did leaving it out help?
- In pi there is no `/clear`. The restart **is** the reset, and the file **is** how you carry context
  forward on purpose.

> Takeaway: more context is not more intelligence. Small, current, true beats big.
