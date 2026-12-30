# Evaluator registration required

This branch deliberately contains no `.breakbench.json`, hidden tests, grader source, or reference solution.

The connected GitHub integration can write the agent-facing branch, but the existing BreakBench evaluator is local-only at `A:\Development\breakbench` and is not present in the connected GitHub repositories. Its challenge registry and digest-generation implementation therefore cannot be inspected or updated from this integration.

Before using `bb grade` on these v2 tasks:
1. Register all ten new challenge IDs in the local evaluator.
2. Create hidden tests for every rubric criterion.
3. Generate the manifest and grader digests with the actual BreakBench tool; do not copy v1 digests or invent placeholders.
4. Verify each unmodified starter fails the intended checks.
5. Verify a separate reference implementation passes all checks.
6. Keep the resulting grader files outside every agent-readable path and repository.

Until those steps are complete, this branch is suitable for source review and agent workflow smoke tests only. It is not ready for scored blind evaluation.
