# Streamer Tools Launch Video Repository Design

## Goal

Keep Remotion launch-video production independent from the deployable `V_streamer_tools` product repository while preserving source, reproducibility evidence, and completed review artifacts for future revisions.

## Repository boundary

- The canonical repository is the public GitHub repository `kurodev-web-tools/streamer-tools-launch-videos`; its source history and Releases remain publicly readable.
- This repository owns Remotion source, package-local dependencies, design and implementation documents, deterministic fixtures, font subsets and licenses, render verification tooling, and release metadata.
- `V_streamer_tools` remains the product/runtime authority. It is read-only input to video tasks and is never imported as a package or modified from a video task.
- Every video records the exact product repository commit used as its UI/copy authority.
- Cloudflare, runtime environment variables, product credentials, API connections, and deployment configuration do not belong here.

## Layout

```text
videos/
  comment-translator/
  viewer-engagement-prompt-board/
legacy/
  hyperframes/
docs/
  superpowers/specs/
  superpowers/plans/
```

Each directory under `videos/` is a standalone Remotion package with its own exact `package.json`, lockfile, TypeScript configuration, lint configuration, source, package-local public assets, and ignored `node_modules/` and `out/` directories. The initial migration preserves the two existing packages without speculative shared abstractions.

`legacy/<toolchain>/` is a narrow preservation exception for completed source that predates this repository and was authored with another video toolchain. It preserves the original pinned source instead of performing an unverified conversion. This exception does not change the Remotion-only default for new work. Large reproducibility inputs from a legacy project, such as captured-frame sprites, remain outside Git and are published as hash-bound Release assets after the source PR merges.

## Source authority

Each video package includes `SOURCE.md` with:

- original product repository and source path;
- exact product commit used for UI and copy;
- exact original video-source commit when one exists;
- migration provenance for untracked source;
- locale/composition IDs and the commands used to verify it.

The prompt-board source is migrated from commit `bcb7146dc522084554edde40135b4541088bdada`. The Comment Translator source currently exists only as untracked files in an isolated `V_streamer_tools` worktree. Its private local path is an untracked migration parameter and must not appear in committed provenance.

Before copying either package, migration records a private-path-aware local inventory of the source files. The allowed set is package source, exact package metadata and lockfile, configuration, deterministic assets, font subsets, and licenses. It explicitly excludes `node_modules/`, generated `out/`, caches, `.omo/`, environment files, and raw logs. Each migrated package commits `MIGRATION_MANIFEST.sha256`, containing only package-relative paths and the original SHA-256 for every allowed source file. Preservation requires a one-to-one match between that tracked manifest and the migrated tree, followed by package checks and a render smoke from a clean checkout of the pushed branch.

## Artifact storage

Git tracks source and small deterministic assets. Generated MP4s, review PNGs, verification receipts, manifests, approval records, and post copy remain ignored in working trees and are published as GitHub Release assets:

- `comment-translator-launch-v1`
- `viewer-engagement-prompt-board-launch-v1`

Each release must include a SHA-256 manifest and enough verification metadata to bind every uploaded artifact to its source. Release creation happens only after the source PR is merged. Every release tag and manifest identifies the exact merged commit, and package checks must pass from that commit.

## Public-safety boundary

- Do not migrate `.omo/`, debug journals, dependency trees, caches, browser state, credentials, environment files, or raw tool logs.
- Scan all tracked files, release metadata, and every release asset for secrets, absolute private paths, tokens, cookies, account identifiers, and private API payloads before publication. Review rendered MP4 frames and stills, plus embedded media metadata, as public content.
- Preserve font license files alongside the package-local font subsets.

## Codex workflow

Future video work starts in this repository from `main` on a short-lived `codex/<video-name>` branch and isolated worktree. The task may explicitly authorize read-only inspection of an exact `V_streamer_tools` commit. Product source is never edited from the video task. Completed video work is merged into this repository, while binary review artifacts are attached to a versioned GitHub Release.

## Product-repository cleanup

Cleanup is transactional:

1. Migrate and verify both source packages.
2. Create the video-repository PR and obtain explicit human approval to merge it.
3. After it is merged, publish and verify both artifact releases against the exact merged commit.
4. Create a separate `V_streamer_tools` PR that reverts PR #661.
5. Treat merge of that revert PR, Cloudflare production validation, and any branch/worktree deletion as separate approval-gated follow-ups.

Until all preservation gates pass, no source worktree, output directory, branch, or artifact is deleted.
