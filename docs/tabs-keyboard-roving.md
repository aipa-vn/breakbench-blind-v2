# Accessible tabs roving focus

## Problem

Implement WAI-ARIA tab keyboard behavior: Left/Right (and Home/End) move focus and selection for horizontal tabs, with one tab in tab order. Preserve panel association and focus.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **TB-01 correct tablist/tab/tabpanel ARIA** (20 points)
- **TB-02 one tab has tabIndex 0** (20 points)
- **TB-03 arrows wrap focus and selection** (20 points)
- **TB-04 Home/End work** (20 points)
- **TB-05 aria-controls/labelledby relationships are valid.** (20 points)

## Agent scope

Edit only `src/challenges/tabs-keyboard-roving.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
