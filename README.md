# BreakBench Blind Holdout v2

This branch is a fresh agent-facing challenge pack for comparing Luna xhigh, Muse xhigh, and Devin.

## Scope

- One shared Vite + React + TypeScript app.
- Ten new challenge components under `src/challenges/`.
- A matching task brief and 100-point rubric under `docs/`.
- No reference solutions and no grader tests are included in this branch.

The earlier v1 challenge set is maintained in the separate `aipa-vn/breakbench-attempts` repository. This repository contains only the v2 agent-facing starter pack.

## Run locally

```powershell
pnpm install
pnpm build
pnpm dev
```

Choose a challenge from the selector. Each task brief identifies the component the agent may edit.

## Agent rules

- Edit only the assigned component under `src/challenges/`.
- Do not modify the shell app, challenge docs, package files, or build configuration.
- Do not add or weaken tests.
- Do not inspect other agents' workspaces or ask for evaluator hints.
- Commit the change when finished.
- Report the root cause, files changed, commands run, and verification results.

## Grading status

This is the fresh starter pack only. It is not yet registered in the local BreakBench grader. The evaluator repository is intentionally not included here. Do not treat a successful build as a challenge pass; hidden evaluator registration and validation are still required.
