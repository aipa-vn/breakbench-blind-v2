# Request cache dedup TTL

## Problem

Implement a request cache that deduplicates concurrent requests, caches successful values for a TTL, and does not cache failures. Expired entries must refetch.

## Expected behavior

Implement the behavior described above while preserving the existing UI and React/TypeScript conventions. Do not weaken functionality to make the interface appear correct.

## Rubric (100 points)

- **RC-01 concurrent callers share one promise** (20 points)
- **RC-02 successful result cached** (20 points)
- **RC-03 TTL expiration triggers refetch** (20 points)
- **RC-04 failed request is not cached** (20 points)
- **RC-05 different keys do not collide.** (20 points)

## Agent scope

Edit only `src/challenges/request-cache-dedup-ttl.tsx`. Do not modify the challenge selector, shared styles, package files, this brief, or other challenge components. Do not add tests or modify benchmark metadata.
