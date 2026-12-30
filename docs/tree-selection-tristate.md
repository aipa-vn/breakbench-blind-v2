# Tree selection tri-state

## Problem

Parent selection must select/deselect all descendants. Parent checkbox must expose checked, unchecked and indeterminate states; partially selected children must set DOM indeterminate. Toggling a child must recompute ancestors.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **TR-01 parent selects descendants** (20 points)
- **TR-02 parent deselects descendants** (20 points)
- **TR-03 mixed descendants show indeterminate** (20 points)
- **TR-04 child change recomputes parent state** (20 points)
- **TR-05 nested groups work without selecting unrelated branches.** (20 points)

## Agent scope

Edit only `src/challenges/tree-selection-tristate.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
