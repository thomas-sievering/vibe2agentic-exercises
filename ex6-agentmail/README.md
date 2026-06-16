# Exercise 6 — Give the Agent a New Power: Email (AgentMail)

**Goal:** see how little it takes to extend a minimal agent. A ~30-line script (the **tool**) plus a
markdown how-to (the **skill**) turns pi into something that sends real email — without touching the harness.

**Time:** ~25 min · pairs · ⚠️ needs internet + an AgentMail key

## Setup (once)

1. Get an AgentMail API key: [agentmail.to](https://www.agentmail.to) → dashboard → **API Keys**.
   (The facilitator may hand out a shared room key.)
2. Copy `.env.example` to `.env` and paste the key into `AGENTMAIL_API_KEY`.
3. Create an inbox and copy its id into `.env`:
   ```
   node create-inbox.js
   ```
   Put the printed `inbox_id` into `.env` as `AGENTMAIL_INBOX_ID`.
4. Smoke-test the tool yourself (no agent yet):
   ```
   node send-email.js --to you@example.com --subject "Test" --text "Hello from the tool"
   ```
   Check your inbox. If that works, the agent will work too.

## Now hand it to the agent

```
cd ex6-agentmail
pi
```

Ask: **"Email \<your address\> a two-line summary of what we covered this morning."**

Watch it:
1. read `skills/send-email.md`,
2. confirm recipient + subject with you (because AGENTS.md says so),
3. call `send-email.js` through its **bash** tool,
4. report the result.

Check your inbox. 🎯

## The point

- A **tool** is just a callable capability — here, a script the agent runs via bash. No magic.
- A **skill** is the how-to plus the rules (confirm first, never leak secrets), loaded on demand.
- You gave a 4-tool agent a brand-new real-world power in minutes. The model never changed — **your
  leverage is the tools, skills, and context you wrap around it.** That is harness engineering.

## Push it further

- Add `read-inbox.js` so the agent can read replies → now it can hold a two-way conversation by email.
- Add a guardrail in the skill: never email external domains without explicit approval.
- Combine with the Ralph loop (Ex5): an agent that works a task list and emails you when it's done.
