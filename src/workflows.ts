export const workflows = {
  architect: {
    title: 'Compare two designs before implementation',
    steps: `Read only. Trace affected callers, state and interfaces using relevant files or the supplied specification. Label assumptions.
Sketch two designs with concrete signatures, state ownership and migration costs. Pick one and explain the trade-off. End with a falsifiable acceptance test. Do not edit files.`,
  },
  tdd: {
    title: 'Reproduce a defect before fixing it',
    steps: `Confirm the authorized project, expected behavior and permitted edits. If unclear, ask before writing. Inspect existing changes and the local test runner. Preserve user edits.
Add a focused regression test first. Run it and record the command, exit status and failing assertion. A setup error or passing test is not RED: stop and explain the gap.
Make the smallest authorized fix. Repeat the same check and nearby tests, then inspect the diff. Report RED and GREEN evidence or what remains unverified. Never weaken assertions.`,
  },
  swarm: {
    title: 'Review independent slices in parallel',
    steps: `Read-only review. Define two disjoint slices, a common baseline and evidence per slice. If delegation is unavailable, return BLOCKED and offer a serial review.
Use spawn_agent with fork=false and run_in_background=true for each slice. Specify scope, no edits, no nested delegation, and required file or test evidence. Track task IDs. Wait with wait_until and inspect get_background_status. A wait timeout is not completion.
Verify each result against its slice and baseline. Missing, duplicate, conflicting or unsupported evidence means BLOCKED. Preserve confirmed findings as ISSUES. Report PASS only with complete, verified coverage. Never claim isolation or concurrency without evidence.`,
  },
} as const
