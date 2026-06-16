# Exercise 4 — Shape the Agent with Files

**Goal:** steer behavior without re-typing instructions every time. `AGENTS.md` sets standing rules;
a **skill** is a how-to the agent loads only when it needs it (progressive disclosure).

**Time:** ~20 min · solo or pairs

This is a tiny "notes" workspace. We'll teach pi how *we* want notes written.

## Part A — standing rules (AGENTS.md)

1. Copy `AGENTS.template.md` to `AGENTS.md` and fill in your rules. Keep it short. For example:
   - tone: terse, German, no fluff
   - every note is one Markdown file in `notes/`
   - filename: `YYYY-MM-DD-kebab-title.md`
   - never overwrite an existing note
2. Run pi in this folder. It loads `AGENTS.md` automatically:
   ```bash
   cd ex4-shape
   pi
   ```
3. Say: **"Add a note: we decided to use pi for the workshop."**
   → Check: did it follow your filename + format rules *without you repeating them*?

## Part B — a skill (loaded on demand)

`skills/add-note.md` is a documented procedure. It is **not** in the prompt by default — it costs no
tokens until needed.

1. Open `skills/add-note.md` and tweak it (e.g. require a `## Tags` section in every note).
2. Tell pi: **"Use the add-note skill to capture today's three key takeaways."**
3. Watch it read the skill file, then follow it.

## The point

- Rules live in **files**, not in your memory or your typing. The folder *is* the agent's brain.
- `AGENTS.md` = always on (small!). Skills = on demand (big detail, zero cost until used).
- Hand the folder to a colleague and they get the same agent. That's how teams share behavior.
