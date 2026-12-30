# Async submit version guard

## Problem

An in-flight save response must not overwrite newer edits. Track edit revisions; indicate saved versus unsaved state correctly; handle overlapping submissions deterministically.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **AV-01 save captures revision** (20 points)
- **AV-02 newer edits survive old response** (20 points)
- **AV-03 latest successful revision updates saved state** (20 points)
- **AV-04 stale responses do not mark current draft saved** (20 points)
- **AV-05 failures expose retry/error state without data loss.** (20 points)

## Agent scope

Edit only `src/challenges/async-submit-version-guard.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
