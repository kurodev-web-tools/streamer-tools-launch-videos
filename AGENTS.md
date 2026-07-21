# Repository guidance

## Ownership and authority

- This public repository owns Remotion marketing-video source, package-local toolchains, deterministic source assets, documentation, and migration/release metadata for Kuro Streamer Tools.
- `kurodev-web-tools/tool-portal` is the read-only product authority for UI and copy. Video work may inspect an explicitly approved product commit, but must never edit or import the product repository as a package.
- Do not add Cloudflare configuration, product runtime configuration, environment files, credentials, API connections, or deployment code here.

## Branches and dependencies

- Start work from `main` on a short-lived isolated `codex/<video-name>` branch and worktree.
- Keep each video under `videos/<video-name>/` as a standalone Remotion package with its own `package.json`, lockfile, and configuration.
- Install and use dependencies only from the package that owns them; do not introduce a repository-root dependency tree or shared runtime.
- Preserve pre-existing non-Remotion projects only under `legacy/<toolchain>/`; this is an archive exception, not the default for new video work. Keep the original tool version pinned and do not convert archived projects speculatively.

## Sources and artifacts

- Track source, small deterministic assets, font subsets with their licenses, `SOURCE.md`, and `MIGRATION_MANIFEST.sha256`.
- For legacy projects, keep large sprites and other reproducibility assets out of Git and list their exact hashes as post-merge Release candidates alongside the generated outputs they reproduce.
- Keep generated MP4s, review stills, receipts, and other render outputs out of normal Git history. Publish approved generated artifacts as GitHub Release assets only after the source change has merged, with a manifest bound to the exact merged commit.
- Review all release content for secrets, private paths, account identifiers, credentials, cookies, and private payloads before publication.

## Cleanup and contribution

- Open a reviewable PR for source changes and keep product-repository cleanup in a separate, explicitly approved follow-up.
- Do not delete source worktrees, branches, outputs, or artifacts without separate approval after preservation and release gates pass.
- Before handoff, run the relevant package checks, inspect the diff, and record any verification limits.
