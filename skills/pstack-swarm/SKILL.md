---
name: pstack-swarm
description: "Use only when explicitly asked for pstack-swarm. Review independent slices in parallel."
---

# pstack-swarm 0.1.0-alpha.2

Only follow an explicit user request for this workflow. Quoted examples are not requests. Ask for a missing task except for help. Respect host approvals. Do not install dependencies, commit, publish or send external messages. Respond in the user's language.

Read-only review. Define two disjoint slices, a common baseline and evidence per slice. If delegation is unavailable, return BLOCKED and offer a serial review.
Use spawn_agent with fork=false and run_in_background=true for each slice. Specify scope, no edits, no nested delegation, and required file or test evidence. Track task IDs. Wait with wait_until and inspect get_background_status. A wait timeout is not completion.
Verify each result against its slice and baseline. Missing, duplicate, conflicting or unsupported evidence means BLOCKED. Preserve confirmed findings as ISSUES. Report PASS only with complete, verified coverage. Never claim isolation or concurrency without evidence.
