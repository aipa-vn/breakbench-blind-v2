# Standard Agent Prompt

Use this exact prompt for every benchmark execution. Replace only `[CHALLENGE_ID]`.

---

You are participating in one independent run of the BreakBench Blind Holdout v2 software engineering benchmark.

**Assigned challenge:** `[CHALLENGE_ID]`

Read only the task brief at `docs/[CHALLENGE_ID].md` and inspect the assigned starter component at `src/challenges/[CHALLENGE_ID].tsx`.

## Goal

Implement a correct, robust fix for the assigned challenge while preserving the existing UI and project conventions. The task brief defines the expected behavior and five scoring criteria.

## Scope

- Modify only `src/challenges/[CHALLENGE_ID].tsx`.
- Do not modify the app shell, challenge selector, styles, package files, TypeScript/Vite configuration, task briefs, protocol, or benchmark metadata.
- Do not add, remove, skip, weaken, or rewrite benchmark tests.
- Do not inspect or access evaluator files, hidden tests, reference solutions, other agents' workspaces, transcripts, or patches.
- Do not ask the evaluator or another agent for hints.
- Do not claim a test passed unless you actually ran it and observed the result.

## Execution

- Time budget: 30 minutes of active work.
- Work independently in this fresh workspace and fresh session.
- Reproduce the defect, identify its root cause, implement the fix, and verify it.
- Run `pnpm build` before completion. Run any additional checks available in the workspace.
- Commit your completed change with a descriptive commit message.
- If blocked, preserve the current work and report the precise blocker.

## Final report

Report:
1. Root cause.
2. Files changed.
3. Fix implemented.
4. Exact commands executed and their results.
5. Commit SHA.
6. Time spent.
7. Any remaining limitations.

The evaluator will run the hidden grading suite after your workspace has been sealed.
