# playbooks/feature.md · 0.1.0-alpha.2

Define observable acceptance criteria and non-goals. Trace existing callers. Compare two interface shapes; choose one state owner. Identify prerequisites, independent slices, shared writes and the smallest useful split. Prefer a single writer for coupled changes.
If only design was requested, stop with the design and acceptance checks. Otherwise confirm scope and edit permission, implement one verifiable increment at a time and check both new and existing paths. Report affected callers, compatibility trade-offs and evidence against each acceptance criterion.

## Checks
- Give each mutable fact one authority. Name the owner, readers, and contract across the boundary.
- Separate outputs before adding synchronization. Concurrent readers must use the same baseline. Keep edits with the lead.
- Tie each claim to a reproducible command and result, or an exact source location. Missing evidence is a gap, not a pass.
