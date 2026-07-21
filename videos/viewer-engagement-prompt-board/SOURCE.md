# Viewer Engagement Prompt Board launch video source

## Provenance

- Original product repository: `kurodev-web-tools/tool-portal`
- Original source path: `marketing/viewer-engagement-prompt-board-launch-video`
- Product/source authority commit: `bcb7146dc522084554edde40135b4541088bdada`
- Source state: the package was tracked at the authority commit and the source worktree was clean before and after migration.
- Original manifest: `MIGRATION_MANIFEST.sha256` is the exact lowercase SHA-256 snapshot of the 39 source files at the product authority commit. It remains unchanged as the original-source record.
- Current manifest: `CURRENT_SOURCE_MANIFEST.sha256` covers the 39 current source-derived package files after the repository relocation adaptation. `SOURCE.md` and both manifests are excluded from that current 39-file set.

## Relocation note

Relocation is resolved for the package provenance gate: `scripts/build-ja-artifacts.mjs` now checks `videos/viewer-engagement-prompt-board` and the migrated design-spec path through an injected, defaulted command executor. The current package is `videos/viewer-engagement-prompt-board`, its adapted-file hashes are bound by `CURRENT_SOURCE_MANIFEST.sha256`, and the current migration plan is `docs/superpowers/plans/2026-07-21-initial-video-migration.md`. Historical product-repository paths remain only in the archived docs and original-source manifest context.

## Locales and compositions

- Locales: `ja`, `en`
- Compositions: `ViewerEngagementPromptBoardLaunchJa`, `ViewerEngagementPromptBoardLaunchEn`

## Verification commands

Run these commands from this package directory after installing its package-local lockfile dependencies:

```text
npm run check
npm run compositions
npm run render:ja:preview
npm run render:en:preview
```

## Final artifact digests

- Japanese `ViewerEngagementPromptBoardLaunchJa`: `0bfcf95321937ff67b73c3e015ca6ca5db97be2c00d11abd46ce3e5f88566268`
- English `ViewerEngagementPromptBoardLaunchEn`: `ff168df2b503b0454d83478e188be0b35bfa09daf32b850e558aba7e00c49498`

The package includes the approved local Noto Sans JP subsets and `public/fonts/OFL.txt` license text. No generated renders or private absolute paths are part of this migration.
