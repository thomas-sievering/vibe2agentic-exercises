# Skill: add-note

How to add a note to this workspace. Loaded on demand — only when the user wants to capture a note.

## Steps

1. Pick a short kebab-case title for the note.
2. Create `notes/<YYYY-MM-DD>-<title>.md`. Never overwrite an existing file — if it exists, append `-2`.
3. Use this structure:

   ```
   # <Title>

   <one or two sentences, the actual note>

   ## Tags
   - <tag>
   ```

4. Confirm to the user with the filename you created.

## Do not
- Do not edit unrelated notes.
- Do not put more than the note asks for. Small and true.
