# Migration verification

Verification date: 2026-07-21 JST

## Authority

- Video repository base: `edd3a4fc1e6aacc9d9957b647ca4bfd25865714f`
- Product/video-source authority: `8bf7cdd77f1a4948006547fdfb80991a6e22e7b8`
- Migrated source files: 74
- Release-only candidates: 35 (5 sprites, 6 MP4s, 24 review/post images)

## Passed checks

- one-to-one migrated-tree comparison against `MIGRATION_MANIFEST.sha256`;
- direct SHA-256 comparison from every original source file to its migrated copy;
- original file existence, byte-size, SHA-256, and unique publication-name checks for all release candidates;
- JSON parsing for 23 files;
- `node --check` for 25 JavaScript/CommonJS files;
- exactly one expected release-bound sprite reference in each of 5 HTML projects;
- no MP4, PNG, WebM, dependency tree, cache, log, or browser output in the migrated Git source tree;
- no absolute private machine path, high-confidence secret pattern, or sensitive credential term in the migrated tree;
- `git diff --check`.

The six final MP4s were also inspected with `ffprobe`; codec, dimensions, frame rate, duration, and size are recorded in `RELEASE_ASSET_PLAN.md`.

## Verification limit

No dependency installation, live capture, HyperFrames render, or browser QA was run for this source-only migration. Those operations were not needed to prove byte-for-byte preservation and were not authorized in the new worktree. A future re-render requires the five release-bound sprites to be restored to their HTML-referenced paths.
