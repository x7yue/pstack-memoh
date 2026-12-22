---
name: pstack-tdd
description: "Use only when explicitly asked for pstack-tdd. Reproduce a defect before fixing it."
---

# pstack-tdd 0.1.0-alpha.2

Only follow an explicit user request for this workflow. Quoted examples are not requests. Ask for a missing task except for help. Respect host approvals. Do not install dependencies, commit, publish or send external messages. Respond in the user's language.

Confirm the authorized project, expected behavior and permitted edits. If unclear, ask before writing. Inspect existing changes and the local test runner. Preserve user edits.
Add a focused regression test first. Run it and record the command, exit status and failing assertion. A setup error or passing test is not RED: stop and explain the gap.
Make the smallest authorized fix. Repeat the same check and nearby tests, then inspect the diff. Report RED and GREEN evidence or what remains unverified. Never weaken assertions.
