# playbooks/investigation.md · 0.1.0-alpha.2

Stay read-only. State the question and the smallest relevant scope. Trace one concrete input from entry point to state owner and observable result. Cite file locations and distinguish observed behavior from motivation. For competing explanations, identify a check that distinguishes them. Report the answer first, then the trace and gaps. Do not turn a finding into a repair.

## Checks
- Tie each claim to a reproducible command and result, or an exact source location. Missing evidence is a gap, not a pass.
- Give each mutable fact one authority. Name the owner, readers, and contract across the boundary.
