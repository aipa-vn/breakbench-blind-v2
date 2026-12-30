# Blind Benchmark Protocol v2

## Compared systems

| System | Required configuration |
| --- | --- |
| Luna | xhigh |
| Muse | xhigh |
| Devin | SWE-2 Flash Medium (record the exact visible model/build label at run time) |

This is an agent-system comparison, not a controlled comparison of equal model architectures. Record model label, reasoning setting, tool availability, and environment for every run.

## Run matrix

Run all ten challenge IDs once per system: 30 independent executions total.

Challenge IDs:
1. tree-selection-tristate
2. table-selection-filter-scope
3. image-upload-url-lifecycle
4. tabs-keyboard-roving
5. async-submit-version-guard
6. request-cache-dedup-ttl
7. date-range-calendar-safe
8. toast-queue-timing
9. wizard-state-preservation
10. multi-select-token-input

## Fair execution rules

1. Freeze this branch at one commit SHA before the first run. Every run starts from that exact SHA.
2. Give each agent a fresh clone/worktree and a fresh conversation/session for every challenge.
3. Start from the same dependency state. Install dependencies before timing, or count installation time for every agent. Never mix these two policies.
4. Allow 30 minutes of active execution per challenge. Record wall-clock start/end and any downtime separately.
5. Run Luna and Muse sequentially on the same local host. Do not let them compete for the same GPUs concurrently. Alternate which one goes first across challenges.
6. Run Devin in its own clean environment. Record its CPU/RAM/runtime constraints; do not imply hardware parity where none exists.
7. Provide the same task brief and the same allowed repository/tool permissions to all three systems. Record unavoidable tool differences rather than hiding them.
8. Do not share prior agent transcripts, patches, hints, or results until all 30 runs have finished.
9. Do not let any agent create or modify the challenge pack, hidden tests, evaluator, or scoring rubric.
10. Capture complete transcripts and tool logs for each run.

## Suggested execution order

Rotate order by challenge to reduce order effects:

| Challenge | First | Second | Third |
| --- | --- | --- | --- |
| tree-selection-tristate | Luna | Muse | Devin |
| table-selection-filter-scope | Muse | Devin | Luna |
| image-upload-url-lifecycle | Devin | Luna | Muse |
| tabs-keyboard-roving | Luna | Devin | Muse |
| async-submit-version-guard | Muse | Luna | Devin |
| request-cache-dedup-ttl | Devin | Muse | Luna |
| date-range-calendar-safe | Luna | Muse | Devin |
| toast-queue-timing | Muse | Devin | Luna |
| wizard-state-preservation | Devin | Luna | Muse |
| multi-select-token-input | Luna | Devin | Muse |

## Scoring

Use hidden tests that are not present in the agent-facing repository. Each challenge is worth 100 points, with five rubric criteria worth 20 points each.

Report these separately:
- score per challenge and total /1000
- fully passed challenges /10
- critical regressions
- time to first passing implementation and total completion time
- test/build commands actually run
- intervention count
- tool failures and retries
- qualitative code quality, scored blind after anonymizing patches

Do not combine tool capability differences into a single model-intelligence score. Publish a raw outcome score and a separately labelled environment-adjusted interpretation.

## Blinding and evaluator isolation

- Keep hidden tests, reference solutions, answer notes, and grading scripts outside this branch and outside every agent workspace.
- The evaluator runs only after an agent has committed and its workspace is sealed.
- Do not put secrets in Git history, ignored files, environment variables accessible to agents, or sibling folders they can read.
- A prompt prohibition is not a security boundary. Use OS/container permissions to deny agents read access to evaluator paths.
- If all agents share one GitHub identity with access to the evaluator repository, GitHub privacy alone does not isolate the grader from them.
