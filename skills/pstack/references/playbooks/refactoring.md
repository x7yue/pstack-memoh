# playbooks/refactoring.md · 0.1.0-alpha.2

Pin the current behavior with a characterization check or a repeatable before/after sample. Identify a redundant branch, duplicated responsibility or invalid state to eliminate. If no baseline exists, stop with a proposed check.
With edit permission, make small structural moves and rerun the check after each. Compare outputs and review callers. Report what became simpler and what stayed equivalent. File new defects as observations only; do not silently change the contract.

## Checks
- Give each mutable fact one authority. Name the owner, readers, and contract across the boundary.
- Tie each claim to a reproducible command and result, or an exact source location. Missing evidence is a gap, not a pass.
