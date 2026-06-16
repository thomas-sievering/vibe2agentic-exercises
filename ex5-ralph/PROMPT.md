You are working through TODO.md, one item at a time. This is one iteration of a loop.

Policy:
1. Read TODO.md and pick the FIRST unchecked item `- [ ]`.
2. If there is none, print `ALL DONE` and stop.
3. Read test/tasks.test.js to learn that item's exact spec.
4. Make the smallest change in src/tasks.js to implement just that one item.
5. Run `node --test`.
6. If that item's tests pass, check its box in TODO.md (`- [x]`) and stop this iteration.
7. If they fail, fix and re-run. Do not touch other items or other files.

Constraints:
- Change only src/tasks.js and TODO.md.
- Never edit the tests.
- One item per iteration — do not race ahead.
