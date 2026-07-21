# Comment Translator X Launch Video English Companion Implementation Plan

> **Archival migration notice:** This is a completed historical plan/spec from `kurodev-web-tools/tool-portal`. References to the old product branch, `task.md`, `app/icon.png`, and product-repository paths or commands are historical evidence only and are not executable instructions in this repository. The current source is `videos/comment-translator`; the current workflow is `docs/superpowers/plans/2026-07-21-initial-video-migration.md`, with provenance in `videos/comment-translator/SOURCE.md`.

> **For agentic workers:** Execute in the current isolated worktree with task-scoped implementer and reviewer subagents, but do not use commit-oriented or branch-finishing steps. This plan is explicitly local and uncommitted. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a verified English companion MP4 while preserving the accepted Japanese composition and artifacts without visual drift.

**Architecture:** Model every visible locale-sensitive value in one readonly `LaunchCopy` contract, pass that contract through the existing shared Remotion component tree, and register Japanese and English compositions with distinct default props. Keep render commands and evidence directories separate so the English workflow cannot overwrite the Japanese master.

**Tech Stack:** Remotion, React, TypeScript, Vitest, Biome, ffmpeg/ffprobe, Pillow image comparison, Chrome native MP4 playback.

**Spec:** `docs/videos/comment-translator/2026-07-17-comment-translator-x-launch-video-design.md` — English companion variant.

**Command context:** Unless a step explicitly says repository root, run commands from `videos/comment-translator`. Resolve bundled media tools with `Get-ChildItem node_modules -Recurse -Filter ffprobe.exe` / `ffmpeg.exe`. Use a local Python runtime with Pillow available. Every listed command must exit 0.

---

## Chunk 1: Preservation baseline and locale contract

### Task 1: Lock the Japanese baseline before source changes

**Files:**
- Read: `videos/comment-translator/out/comment-translator-free-launch.mp4`
- Read: `videos/comment-translator/out/frames/review-001.png` through `review-009.png`
- Create locally: `videos/comment-translator/out/english-variant-preservation-baseline.txt`

- [x] From the nested package cwd, run `Get-FileHash -Algorithm SHA256 out/comment-translator-free-launch.mp4,out/frames/review-001.png,...,out/frames/review-009.png` and write the exact path/hash pairs plus frame mapping to `out/english-variant-preservation-baseline.txt`.
- [x] Resolve bundled `ffprobe.exe`, then run it with `-count_frames -show_entries stream=codec_name,width,height,avg_frame_rate,nb_read_frames:format=duration -of json`; require H.264, 1080 x 1080, 30/1, 450 frames, 15.000 seconds, one video stream, and zero audio streams.
- [x] From repository root, run `git branch --show-current` and require `codex/comment-translator-x-launch-remotion`; run `git status --short` and confirm only the already-scoped launch-video docs/package/task changes are present.

### Task 2: Add failing bilingual content contracts

**Files:**
- Modify: `videos/comment-translator/src/content.test.ts`
- Modify: `videos/comment-translator/src/timeline.test.ts`
- Modify: `videos/comment-translator/src/content.ts`

- [x] Extend tests first to require readonly Japanese and English locale bundles with identical key coverage.
- [x] Assert the exact approved English hook split, status/UI strings, `JA` badge, Japanese source, English translation, positioning, and CTA.
- [x] Assert the existing Japanese bundle remains byte-for-byte equal to its current visible-copy contract.
- [x] Assert both locale publication surfaces reject price, links, contact data, and delivered Creator claims.
- [x] From the nested package cwd, run `npm run test -- --run` and confirm RED because the English bundle and complete locale contract do not exist.
- [x] Implement the minimum `LaunchCopy` type, `JA_LAUNCH_COPY`, `EN_LAUNCH_COPY`, locale registry, and locale-aware empty-state helper.
- [x] Re-run tests and confirm GREEN.

## Chunk 2: Shared rendering and independent compositions

### Task 3: Route the locale contract through shared components

**Files:**
- Modify: `videos/comment-translator/src/CommentTranslatorLaunch.tsx`
- Modify: `videos/comment-translator/src/components/DemoWorkspace.tsx`
- Modify: `videos/comment-translator/src/components/StartControl.tsx`
- Modify: `videos/comment-translator/src/components/LaunchCta.tsx`

- [x] Add typed readonly `copy` props and remove every locale-sensitive hardcoded string from components.
- [x] Render the approved hook line split and source-language badge from the locale contract.
- [x] Keep the shared timeline, 14-frame CTA fade, Start/no-autostart state, source-before-translation order, tokens, safe area, and component hierarchy unchanged.
- [x] Add only bounded English typography overrides within the approved 54–82px range where required for fit.
- [x] From the nested package cwd, run `npm run test -- --run`, `npm run typecheck`, and `npm run lint`; require all tests and both static checks to exit 0.

### Task 4: Register and render the English composition independently

**Files:**
- Modify: `videos/comment-translator/src/Root.tsx`
- Modify: `videos/comment-translator/package.json`

- [x] Register `CommentTranslatorFreeLaunch` with Japanese copy and `CommentTranslatorFreeLaunchEn` with English copy.
- [x] Preserve the existing Japanese `render` command and output path.
- [x] Add `render:en` targeting only `out/comment-translator-free-launch-en.mp4` and `still:en` targeting only `CommentTranslatorFreeLaunchEn`.
- [x] From the nested package cwd, run `npm run compositions` and require both IDs at 1080 x 1080, 30fps, 450 frames.
- [x] From the nested package cwd, run `npm run render:en`; do not invoke the Japanese render command.
- [x] Re-run `Get-FileHash -Algorithm SHA256 out/comment-translator-free-launch.mp4` and require exact equality with Task 1.

## Chunk 3: Regression and English visual QA

### Task 5: Prove Japanese visual preservation

**Files:**
- Create locally: `videos/comment-translator/out/frames-ja-regression/review-001.png` through `review-009.png`

- [x] For frames 15, 75, 135, 165, 285, 345, 405, 440, and 449, run `npm run still -- out/frames-ja-regression/review-00N.png --frame=<frame> --overwrite --gl=swiftshader --timeout=60000 --log=error`; never run the Japanese MP4 render.
- [x] Use bundled Python/Pillow `Image.open(...).convert("RGB")` and `ImageChops.difference(...)` to compare each regression file against its exact accepted `out/frames/review-00N.png` counterpart.
- [x] Require equal dimensions and `ImageChops.difference(...).getbbox() is None` for all nine pairs; any non-empty bbox blocks English completion.

### Task 6: Verify the English master and visuals

**Files:**
- Create locally: `videos/comment-translator/out/comment-translator-free-launch-en.mp4`
- Create locally: `videos/comment-translator/out/frames-en/review-001.png` through `review-009.png`
- Create locally: `videos/comment-translator/out/frames-en/review-contact-sheet.png`
- Create locally: `videos/comment-translator/out/visual-qa-en.md`

- [x] Resolve bundled `ffprobe.exe` and verify H.264, 1080 x 1080, 30fps, 450 frames, 15.000 seconds, one video stream, and zero audio streams using the Task 1 JSON fields.
- [x] Resolve bundled `ffmpeg.exe` and run `-v error -i out/comment-translator-free-launch-en.mp4 -c:v rawvideo -f null NUL`; require exit 0 after all 450 frames.
- [x] For the nine fixed frames, run `npm run still:en -- out/frames-en/review-00N.png --frame=<frame> --overwrite --gl=swiftshader --timeout=60000 --log=error`; build `out/frames-en/contact-sheet-en.png` with bundled Python/Pillow as a 3 x 3 sheet.
- [x] Inspect every English frame for clipping, natural line breaks, `JA` badge, Japanese source, English translation, no-autostart, CTA legibility, privacy, and unsupported claims.
- [x] Serve the nested package on loopback with bundled Python, play the complete English MP4 at 1x through Chrome DevTools, and require `ended=true`, `currentTime=15`, `duration=15`, `error=null`, and zero console warnings/errors; close the tab and stop the exact server PID.
- [x] Record the fresh English evidence and Japanese preservation result in `out/visual-qa-en.md`.

### Task 7: Final verification and local handoff

**Files:**
- Modify: `task.md`

- [x] From the nested package cwd, run `npm run test -- --run`, `npm run typecheck`, `npm run lint`, and `npm run compositions`; from repository root run `git diff --check`. Require exit 0 and both composition IDs.
- [x] Run scoped scans over the changed launch-video TS/TSX/JSON/MD files for high-confidence credential assignments, `Authorization`/Bearer values, private identifiers, `console.log`, `debugger`, `.debug-journal.md`, type suppressions, and unexpected external I/O; require zero actionable matches and zero debug-journal files.
- [x] Run independent read-only design-system/functional and visual/CJK reviewer subagents against the fresh English contact sheet, source, metadata/decode, and playback evidence; require both to return PASS with no blockers.
- [x] If any repair changes source, copy, layout, timing, font loading, composition props, or render configuration, first recheck the preserved Japanese MP4 SHA-256 without rerendering it, then rerun all nine Task 5 Japanese regression stills and zero-drift comparisons. Rerun the Task 7 tests/typecheck/lint/compositions/`git diff --check` bundle and scoped scans. Next rerun `render:en` and all of Task 6: MP4 metadata, full decode, nine English stills, contact sheet, Chrome playback, and `visual-qa-en.md`. Finally rerun both reviewers. Stale pre-repair evidence cannot satisfy completion.
- [x] Update `task.md` with both output paths, Japanese-preservation result, English playback result, local/uncommitted state, and X post-upload transcode residual risk.
- [x] Leave all changes and outputs local and uncommitted; do not post, upload, commit, push, or create a PR.
