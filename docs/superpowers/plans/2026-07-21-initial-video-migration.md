# Initial Launch Video Migration Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Preserve the Comment Translator and Live Prompt Board Remotion projects in the dedicated launch-video repository and create a reviewable source PR; later approval-gated phases publish releases and prepare the product cleanup PR.

**Architecture:** Keep both existing Remotion packages independent under `videos/`, preserve their exact package-local toolchains, and bind each package to its product/source authority with `SOURCE.md`. Store generated binaries outside normal Git history as GitHub Release assets, then remove the prompt-board package from the deployable product repository through a separate PR.

**Tech Stack:** Git/GitHub, Remotion, React, TypeScript, Vitest, Biome, npm exact lockfiles, SHA-256 manifests, GitHub Releases, Cloudflare Workers Builds.

---

## Current execution boundary

This execution stops after Task 6 creates the Draft source PR. It does not merge that PR, publish a Release, prepare the product cleanup PR, merge any product PR, validate production Cloudflare, or delete a branch/worktree. Tasks 7–9 are deferred follow-up phases and require the prerequisites and fresh human approvals stated below.

## Chunk 1: Repository authority and source migration

### Task 1: Record repository policy

**Files:**
- Create: `AGENTS.md`
- Create: `.gitignore`
- Modify: `README.md`
- Create: `docs/superpowers/specs/2026-07-21-launch-video-repository-design.md`
- Create: `docs/superpowers/plans/2026-07-21-initial-video-migration.md`

- [x] Describe the product-repository read-only boundary and short-lived branch workflow.
- [x] Document source versus Release-asset ownership.
- [x] Confirm no Cloudflare or product runtime configuration is introduced.
- [x] Ignore `**/node_modules/`, `**/out/`, `/release-staging/`, caches, `.env*`, receipts, review images, and rendered media from normal Git history.
- [x] Commit the authority documents separately.

### Task 2: Inventory source and artifact trees

**Read-only sources:**
- `$translatorSourceRoot/marketing/comment-translator-launch-video` from an explicitly supplied isolated `V_streamer_tools` worktree containing the untracked Comment Translator package
- `$promptBoardSourceRoot/marketing/viewer-engagement-prompt-board-launch-video` from an explicitly supplied isolated `V_streamer_tools` worktree at commit `bcb7146dc522084554edde40135b4541088bdada`

- [ ] Set `$translatorSourceRoot` and `$promptBoardSourceRoot` only in the current PowerShell process; do not persist their values.
- [ ] Require `git -C $translatorSourceRoot rev-parse HEAD` to equal `a0858ecf5304fbd3926cc50e89071af948345785` and `git -C $promptBoardSourceRoot rev-parse HEAD` to equal `bcb7146dc522084554edde40135b4541088bdada` before inventory or copy.
- [ ] Enumerate files recursively and reject `node_modules/`, `out/`, caches, `.omo/`, `.env*`, raw logs, or any file outside the allowed source/metadata/config/assets/fonts/licenses set.
- [ ] For each allowed file, run `Get-FileHash -Algorithm SHA256`, normalize its package-relative path to `/`, and record path, size, and hash without modifying either source worktree.
- [ ] Keep source worktree paths in untracked migration parameters; never commit private absolute paths.
- [ ] Commit a sanitized `MIGRATION_MANIFEST.sha256` in each migrated package with only package-relative paths and original hashes.
- [ ] Identify locale output directories and required Release assets.
- [ ] Exclude dependency trees, caches, `.omo/`, and debug artifacts.
- [ ] Define the migrated-source path set as package files originating in the source worktree; exclude only migration-added `SOURCE.md` and `MIGRATION_MANIFEST.sha256`. Fail unless that path set equals the manifest path set exactly, so both missing and extra source files are detected before hash comparison.

### Task 3: Migrate Comment Translator source

**Files:**
- Create: `videos/comment-translator/**`
- Create: `videos/comment-translator/SOURCE.md`
- Create: `videos/comment-translator/MIGRATION_MANIFEST.sha256`
- Create: `docs/videos/comment-translator/2026-07-17-comment-translator-x-launch-video-design.md`
- Create: `docs/videos/comment-translator/2026-07-17-comment-translator-x-launch-video.md`
- Create: `docs/videos/comment-translator/2026-07-17-comment-translator-x-launch-video-english-companion.md`

- [ ] Copy only the standalone package source and package-local licensed assets.
- [ ] Migrate the approved design and implementation documents from `docs/superpowers/specs/2026-07-17-comment-translator-x-launch-video-design.md`, `docs/superpowers/plans/2026-07-17-comment-translator-x-launch-video.md`, and `docs/superpowers/plans/2026-07-17-comment-translator-x-launch-video-english-companion.md`.
- [ ] Record original product repository `kurodev-web-tools/tool-portal`, untracked-source provenance, product authority commit `a0858ecf5304fbd3926cc50e89071af948345785`, source-relative path, locale IDs `ja` / `en`, composition IDs `CommentTranslatorFreeLaunch` / `CommentTranslatorFreeLaunchEn`, and `npm run check`, `npm run compositions`, `npm run render`, and `npm run render:en` in `SOURCE.md`.
- [ ] Compare the complete manifest path set to the migrated path set, then compare every migrated file hash to the original manifest.
- [ ] Run the package check after obtaining live approval for dependency installation in the new repository.

### Task 4: Migrate Live Prompt Board source

**Files:**
- Create: `videos/viewer-engagement-prompt-board/**`
- Create: `videos/viewer-engagement-prompt-board/SOURCE.md`
- Create: `videos/viewer-engagement-prompt-board/MIGRATION_MANIFEST.sha256`
- Create: `docs/videos/viewer-engagement-prompt-board/2026-07-19-viewer-engagement-prompt-board-x-promo-video-design.md`
- Create: `docs/videos/viewer-engagement-prompt-board/2026-07-19-viewer-engagement-prompt-board-x-promo-video-stage-a.md`

- [ ] Copy the package at source commit `bcb7146dc522084554edde40135b4541088bdada`.
- [ ] Migrate the approved design and implementation documents from `docs/superpowers/specs/2026-07-19-viewer-engagement-prompt-board-x-promo-video-design.md` and `docs/superpowers/plans/2026-07-19-viewer-engagement-prompt-board-x-promo-video-stage-a.md`.
- [ ] Record original product repository `kurodev-web-tools/tool-portal`, product/source authority commit `bcb7146dc522084554edde40135b4541088bdada`, source-relative path, locale IDs `ja` / `en`, composition IDs `ViewerEngagementPromptBoardLaunchJa` / `ViewerEngagementPromptBoardLaunchEn`, and `npm run check`, `npm run compositions`, `npm run render:ja:preview`, and `npm run render:en:preview` in `SOURCE.md`.
- [ ] Compare the complete manifest path set to the migrated path set, then compare every migrated file hash to the original manifest.
- [ ] Run the package check after obtaining live approval for dependency installation in the new repository.

## Chunk 2: Artifact preservation and publication

### Task 5: Prepare immutable Release payloads

**Generated outputs:**
- `release-staging/comment-translator-launch-v1/`
- `release-staging/viewer-engagement-prompt-board-launch-v1/`

- [ ] Copy only approved MP4s, review stills, verification receipts, manifests, approval records, and post copy.
- [ ] Generate a preliminary asset-digest inventory without a source-commit claim and without changing source outputs; the publishable Release manifest is generated only in Task 7 after the merged commit exists.
- [ ] Run a secret/private-identifier scan across `git ls-files`, Release metadata, and the entire staging payload; fail on private absolute paths, `.env`, tokens, cookies, credentials, account identifiers, or private API payloads.
- [ ] Review every MP4/still, embedded media metadata, receipt, manifest, approval record, and post-copy file as public content.
- [ ] Use `ffprobe` to inspect every MP4 for streams, duration, dimensions, codecs, and metadata; inspect every review still visually and verify all text receipts/manifests before publication.
- [ ] Verify every manifest entry before upload.

### Task 6: Publish the source branch

- [ ] Commit source migrations in atomic per-video commits.
- [ ] Push `codex/initial-video-migration`.
- [ ] Immediately before the Comment Translator clean-checkout command, reconfirm explicit live approval to install dependencies in that package only; do not run a repository-root install.
- [ ] From a clean checkout of the pushed branch run `npm ci`, `npm run check`, `npm run compositions`, `npx remotion still src/index.ts CommentTranslatorFreeLaunch out/.tmp/migration-smoke-ja.png --frame=0 --gl=swiftshader --overwrite`, and the same command with `CommentTranslatorFreeLaunchEn` / `migration-smoke-en.png`.
- [ ] Immediately before the Viewer Engagement Prompt Board clean-checkout command, reconfirm explicit live approval to install dependencies in that package only; do not run a repository-root install.
- [ ] From a clean checkout of the pushed branch run `npm ci`, `npm run check`, `npx remotion still src/index.ts ViewerEngagementPromptBoardLaunchJa out/.tmp/migration-smoke-ja.png --frame=0 --gl=swiftshader --overwrite`, and the same command with `ViewerEngagementPromptBoardLaunchEn` / `migration-smoke-en.png`.
- [ ] Open a Draft PR to the video repository `main`.
- [ ] Stop for explicit human merge approval; do not create releases from an unmerged branch.

### Task 7: Publish releases after the source PR is merged (deferred follow-up)

- [ ] Obtain explicit human approval for the source PR merge and confirm it has been merged.
- [ ] Separately obtain explicit human approval to publish both public GitHub Releases.
- [ ] Fetch and verify the exact merged `main` commit.
- [ ] Create a clean checkout of that exact merged commit and run `npm ci` only with live dependency-install approval.
- [ ] In `videos/comment-translator`, run `npm run check`, `npm run compositions`, and the two exact `npx remotion still` commands from Task 6.
- [ ] In `videos/viewer-engagement-prompt-board`, run `npm run check`, `npm run compositions`, and the two exact `npx remotion still` commands from Task 6.
- [ ] Generate each publishable Release manifest with every asset digest and the exact merged `main` commit; verify the manifest before upload.
- [ ] Re-run the secret/private-identifier scan against the final Release manifests, final Release titles/notes/tags, and exact final upload file set; publication remains blocked on any finding.
- [ ] Publish `comment-translator-launch-v1` and `viewer-engagement-prompt-board-launch-v1` Release assets bound to that merged commit.
- [ ] Re-download or query Release asset metadata and verify uploaded sizes/digests when available.

## Chunk 3: Product repository cleanup

### Task 8: Prepare the product cleanup PR (deferred follow-up)

**Repository:** `V_streamer_tools`

- [ ] Require both Release tags to be public, re-downloaded/re-queried, digest-verified, and bound to the exact merged video-repository commit before starting.
- [ ] Obtain explicit human approval to begin the product cleanup phase.
- [ ] Fetch `origin/main` and create an isolated short-lived cleanup branch.
- [ ] Revert merge commit `29121cb406a0cd4afe50c7bbb57e321b61da8e84` without touching unrelated main changes.
- [ ] With separately approved product-repository dependencies available, run `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `npm run build:cloudflare`. These are local checks only; do not run `wrangler deploy`, `wrangler versions upload`, `npm run deploy:cloudflare`, `npm run upload:cloudflare`, or any provider/live mutation.
- [ ] Push and open a Draft PR to `main` with links to the preserved video source and releases.
- [ ] Do not merge this PR. Cloudflare production validation and branch/worktree deletion require later explicit approvals.

## Chunk 4: Final preservation gate

### Task 9: Produce cleanup handoff (deferred follow-up)

- [ ] Report source commits, Release tags/assets/digests, PR URLs, and Cloudflare build evidence.
- [ ] List all remaining dirty/untracked source worktrees.
- [ ] Provide the exact post-merge order for deleting obsolete branches and worktrees.
- [ ] Leave all original source worktrees intact until both PRs and the Cloudflare deployment are confirmed.
