# Setup

Target: everyone has a working agent in ~10 minutes. If yours breaks, grab the room API key and pair up.

## 1. Node.js

```bash
node --version   # need 18 or higher
```

No version? Install from https://nodejs.org (LTS). We use the **built-in** test runner, so there is
nothing else to install — no `npm install`, no network needed during exercises.

## 2. pi

Install pi (https://pi.dev). Then make a key available — either:

- **Your own** subscription / API key, or
- the **room key** the facilitator hands out (paste it where pi expects its key).

Verify pi runs:

```bash
cd ex1-first-loop
pi
```

Ask it: `Which tools do you have?` — you should see **read, write, edit, bash**. That's the whole agent.

> If `pi` needs a flag to point at the room key or a model, the facilitator will show the exact line.
> The headless invocation used by the Ralph loop is in `ex5-ralph/` — adjust it to your pi version if needed.

## 3. Clone this repo

```bash
git clone <repo-url> vibe2agentic-exercises
cd vibe2agentic-exercises
node --test ex3-backpressure   # should show FAILING tests — that's expected
```

Red tests = your toolchain works. Off you go to `ex1-first-loop/`.
