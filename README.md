# Vibe → Agentic: Workshop Exercises

Hands-on scaffold for the one-day workshop **Vom Vibe Coding zum Agentic Engineering**.

You drive the agent (`pi`). **You do not write code by hand** — pi generates it. Your job is to
steer, check, and decide. The tests are the truth.

## Before you start

See [`SETUP.md`](./SETUP.md). You need:

- Node.js 18+ (`node --version`) — gives us `node --test`, **no `npm install` needed**
- `pi` installed and a working key (your subscription or the one provided in the room)

Verify the toolchain:

```bash
node --test ex3-backpressure
```

You should see tests **fail** (red). That's correct — pi will make them green.

## The exercise ladder

Each exercise builds on the feeling of the last.

| # | Folder | You learn to feel… |
|---|--------|--------------------|
| 1 | `ex1-first-loop` | An agent is just read/write/edit/bash in a loop |
| 2 | `ex2-context` | Context rot, the dumb zone, and a clean restart |
| 3 | `ex3-backpressure` | A check turns activity into progress (and its absence into lies) |
| 4 | `ex4-shape` | Files steer behavior: AGENTS.md + skills |
| 5 | `ex5-ralph` | Autonomy + constraints + metric + short loop = Ralph |
| 6 | `ex6-agentmail` | Extend the agent: a custom tool + skill gives pi a new power (email) |

Start in `ex1-first-loop/` and read that folder's `README.md`.

> ⚠️ `ex6-agentmail` is the only exercise that needs internet + an API key (AgentMail).

## House rules

- Run `pi` from **inside** the exercise folder so it picks up that folder's `AGENTS.md`.
- After every change pi makes, **run the test** before you believe it.
- When the agent gets stuck or dumb, don't argue with it — **restart clean** (Exercise 2).
