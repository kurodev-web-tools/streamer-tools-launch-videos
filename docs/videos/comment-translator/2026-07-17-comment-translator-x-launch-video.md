# Comment Translator X Launch Video Implementation Plan

> **Archival migration notice:** This is a completed historical plan/spec from `kurodev-web-tools/tool-portal`. References to the old product branch, `task.md`, `app/icon.png`, and product-repository paths or commands are historical evidence only and are not executable instructions in this repository. The current source is `videos/comment-translator`; the current workflow is `docs/superpowers/plans/2026-07-21-initial-video-migration.md`, with provenance in `videos/comment-translator/SOURCE.md`.

> **For Codex:** Execute this plan in the existing isolated worktree on `codex/comment-translator-x-launch-remotion`. Keep all outputs local and uncommitted.

**Goal:** Produce a verified 15-second square MP4 for the Kuro Live Comment Translator Free launch announcement.

**Architecture:** Add a standalone Remotion package under `videos/comment-translator` so marketing dependencies and rendered output do not affect the production Next.js runtime. Pure timeline helpers own scene boundaries and opacity/transform values; React components consume those helpers and the fixed design tokens.

**Tech Stack:** Remotion, React, TypeScript, Vitest, Biome, ffmpeg/ffprobe.

**Spec:** `docs/videos/comment-translator/2026-07-17-comment-translator-x-launch-video-design.md`

## Chunk 1: Contract and project shell

### Task 1: Establish deterministic timeline contracts

**Files:**
- Create: `videos/comment-translator/package.json`
- Create: `videos/comment-translator/package-lock.json`
- Create: `videos/comment-translator/.gitignore`
- Create: `videos/comment-translator/tsconfig.json`
- Create: `videos/comment-translator/biome.json`
- Create: `videos/comment-translator/src/timeline.test.ts`
- Create: `videos/comment-translator/src/timeline.ts`

- [x] Install pinned dependencies inside the standalone package; retain `package-lock.json`, ignore `node_modules/` and `out/`.
- [x] Write tests for 1080x1080, 30fps, 450-frame metadata and all six ordered scene intervals.
- [x] Run the focused test and confirm RED because the timeline module does not exist.
- [x] Implement the minimum readonly timeline model and pure progress helpers.
- [x] Re-run the focused test and confirm GREEN.
- [x] Run TypeScript and Biome checks.

### Task 2: Build the brand and demo composition

**Files:**
- Create: `videos/comment-translator/DESIGN.md`
- Create: `videos/comment-translator/src/index.ts`
- Create: `videos/comment-translator/src/Root.tsx`
- Create: `videos/comment-translator/src/CommentTranslatorLaunch.tsx`
- Create: `videos/comment-translator/src/content.ts`
- Create: `videos/comment-translator/src/content.test.ts`
- Create: `videos/comment-translator/src/tokens.ts`
- Create: `videos/comment-translator/src/fonts.ts`
- Create: `videos/comment-translator/src/components/BrandMark.tsx`
- Create: `videos/comment-translator/src/components/DemoWorkspace.tsx`
- Create: `videos/comment-translator/src/components/LaunchCta.tsx`
- Copy: `app/icon.png` to `videos/comment-translator/public/kuro-icon.png`
- Copy: bundled Zen Kaku Gothic New 700/900 WOFF2 files to `videos/comment-translator/public/fonts/`

- [x] Add copy/fixture contract tests for `content.ts` before the component exists and confirm RED.
- [x] Load both local font weights through Remotion and wait for them before rendering.
- [x] Implement primitives using the shared brand tokens and documented component-local layout values.
- [x] Implement the six storyboard scenes with frame-driven transform/opacity motion.
- [x] Ensure Start is explicit, connection alone stays stopped, and source precedes translation.
- [x] Re-run tests, TypeScript, Biome, and Remotion composition checks.

## Chunk 2: Render and evidence

### Task 3: Render the deliverables

**Files:**
- Create locally: `videos/comment-translator/out/comment-translator-free-launch.mp4`
- Create locally: `videos/comment-translator/out/frames/*.png`

- [x] Run `npm run compositions` and confirm composition ID `CommentTranslatorFreeLaunch` at 1080x1080, 30fps, 450 frames.
- [x] Run `npm run render` for the full H.264 MP4.
- [x] Render fixed evidence frames 15, 75, 135, 165, 285, 345, 405, and 440 plus every scene boundary at `from - 1`, `from`, and `to - 1` where valid.
- [x] Verify codec, resolution, frame rate, duration, and audio absence with `ffprobe`.

### Task 4: Visual QA and final review

**Files:**
- Modify: `task.md`
- Create locally: `videos/comment-translator/out/visual-qa.md`

- [x] Inspect all representative frames at full resolution.
- [x] Play the complete MP4 from start to finish and record temporal order, flicker, readability, and Start-to-translation observations.
- [x] Check clipping, contrast, CJK rendering, fixture privacy, scene order, no-autostart messaging, and CTA legibility.
- [x] Run fresh tests, typecheck, Biome, `git diff --check`, and scoped secret/debug scans.
- [x] Run runtime audit with three hypotheses: boundary overlap, translation-before-source, and output metadata drift.
- [x] Route significant implementation through final review; repair Critical/Major findings and re-render.
- [x] Update `task.md` with local-uncommitted artifact state, completed playback verification, X-transcode residual risk, and no-publication boundary.
