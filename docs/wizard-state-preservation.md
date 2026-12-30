# Wizard state preservation

## Problem

Keep values across step navigation, validate each step before advancing, and validate the full form before finish. Back navigation must not clear valid values.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **WZ-01 values persist across steps** (20 points)
- **WZ-02 invalid step blocks advance** (20 points)
- **WZ-03 back/forward retains data** (20 points)
- **WZ-04 final validation covers all fields** (20 points)
- **WZ-05 completion summary reflects submitted values.** (20 points)

## Agent scope

Edit only `src/challenges/wizard-state-preservation.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
