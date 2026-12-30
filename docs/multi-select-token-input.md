# Multi-select token input

## Problem

Normalize tokens, prevent duplicates case-insensitively, support Enter/comma creation, and remove the last token with Backspace when input is empty. Maintain accessible labels.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **MT-01 Enter creates token** (20 points)
- **MT-02 comma creates token** (20 points)
- **MT-03 duplicate prevention case-insensitive** (20 points)
- **MT-04 Backspace removes last token only when input empty** (20 points)
- **MT-05 remove buttons and input have accessible names.** (20 points)

## Agent scope

Edit only `src/challenges/multi-select-token-input.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
