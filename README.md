# streamer-tools-launch-videos

Public Remotion source for Kuro Streamer Tools marketing and launch videos. This repository is the video-production authority; `kurodev-web-tools/tool-portal` is read-only authority for the product UI and copy used in a video.

## Planned migration layout

```text
videos/
  comment-translator/
  viewer-engagement-prompt-board/
legacy/
  hyperframes/
    kuro-stream-kit-x-demo/
docs/
  superpowers/specs/
  superpowers/plans/
```

The migration plan will add each directory under `videos/` as a standalone package with its own lockfile, configuration, source, and package-local assets.

`legacy/hyperframes/` is a preservation-only exception for launch videos that were already authored with HyperFrames before this repository became the video-production authority. It preserves the original pinned source and capture tooling without treating HyperFrames as the default for new work. New videos remain standalone Remotion packages under `videos/`.

## Planned package commands

After migration, run these commands from the relevant package directory after installing that package's lockfile dependencies:

```text
videos/comment-translator/
  npm ci
  npm run check
  npm run compositions
  npm run render
  npm run render:en

videos/viewer-engagement-prompt-board/
  npm ci
  npm run check
  npm run compositions
  npm run render:ja:preview
  npm run render:en:preview
```

## Provenance and artifacts

Each package records its product/source authority, commit, source path, compositions, locales, and verification commands in `SOURCE.md`. `MIGRATION_MANIFEST.sha256` binds the tracked package-relative source set to its original hashes.

Git tracks source, documentation, small deterministic assets, and font licenses. Generated MP4s, review stills, receipts, and other render outputs are published as GitHub Release assets only after the source PR merges. Every release includes a digest manifest tied to the exact merged commit.

Legacy projects keep only reviewable source and small deterministic files in Git. Large frame sprites, final MP4s, and review images are hash-bound in the source PR and published as GitHub Release assets after that PR merges.

## Contribution workflow

Create a short-lived isolated `codex/<video-name>` branch from `main`, keep the product repository read-only, and make changes inside the relevant standalone package. Run that package's checks, review all public-facing output for private data, and open a source PR. Release publication, product cleanup, and branch/worktree deletion are separate approval-gated follow-ups; no cleanup is performed without explicit approval.
