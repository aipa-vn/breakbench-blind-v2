# Image upload object URL lifecycle

## Problem

Manage object URLs when a file is selected, replaced, removed, or component unmounts. Reject non-image files and avoid leaking URLs.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **IM-01 image preview uses object URL** (20 points)
- **IM-02 replacing revokes prior URL** (20 points)
- **IM-03 removing revokes URL** (20 points)
- **IM-04 unmount revokes active URL** (20 points)
- **IM-05 non-image input is rejected and UI remains stable.** (20 points)

## Agent scope

Edit only `src/challenges/image-upload-url-lifecycle.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
