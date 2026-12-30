# Date range calendar safe math

## Problem

Treat date input values as calendar dates, not local timestamps. Compute inclusive day count correctly across months, leap days and timezone offsets; validate reversed/invalid ranges.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **DC-01 same day is one day** (20 points)
- **DC-02 month/year boundaries correct** (20 points)
- **DC-03 leap day handled** (20 points)
- **DC-04 timezone-independent date math** (20 points)
- **DC-05 invalid/reversed ranges show validation and no negative duration.** (20 points)

## Agent scope

Edit only `src/challenges/date-range-calendar-safe.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
