# Table selection filter scope

## Problem

Select visible rows must preserve selections hidden by the active filter. Header checkbox must represent only visible rows, including indeterminate state. Individual selection must not mutate hidden rows.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **SF-01 select visible rows** (20 points)
- **SF-02 hidden selections preserved** (20 points)
- **SF-03 deselect visible preserves hidden** (20 points)
- **SF-04 header checked/indeterminate reflects visible rows** (20 points)
- **SF-05 empty filter result is safe.** (20 points)

## Agent scope

Edit only `src/challenges/table-selection-filter-scope.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
