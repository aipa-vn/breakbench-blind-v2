# Toast queue independent timing

## Problem

Each toast has its own lifecycle. Expiring an older toast must not remove a newer one. Support manual dismissal and clean timers on unmount.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **TQ-01 multiple toasts coexist** (20 points)
- **TQ-02 independent expiry** (20 points)
- **TQ-03 dismiss removes only target** (20 points)
- **TQ-04 timer cleanup on unmount** (20 points)
- **TQ-05 stable unique identity under same-millisecond additions.** (20 points)

## Agent scope

Edit only `src/challenges/toast-queue-timing.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
