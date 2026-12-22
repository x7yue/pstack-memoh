# playbooks/bug-fix.md · 0.1.0-alpha.2

Pin expected vs actual behavior. Reproduce the defect at the reported boundary. If the reproduction is unavailable, give a diagnosis plan, not a claimed fix.
Compare plausible causes and find the first wrong transition. For a cheap local test, first add the failing behavior assertion and confirm the intended failure, not a setup error. Otherwise record why and preserve a reproducible check.
Only with scope and edit permission, apply the smallest causal fix. Repeat the same reproduction and nearby tests. Show before/after evidence, files touched and gaps. Never weaken assertions or claim end-to-end success from a different surface.

## Checks
- Tie each claim to a reproducible command and result, or an exact source location. Missing evidence is a gap, not a pass.
- Distinguish the cause from the first visible symptom. Test a competing explanation before patching.
