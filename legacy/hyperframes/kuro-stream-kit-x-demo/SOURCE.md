# Source authority

- Product repository: `kurodev-web-tools/tool-portal`
- Product/video-source authority commit: `8bf7cdd77f1a4948006547fdfb80991a6e22e7b8`
- Original repository-relative source roots: `output/hyperframes/` and `output/playwright/`
- Source toolchain: HyperFrames `0.6.20`
- Capture toolchain: Playwright `1.60.0` from each capture package lockfile
- Locales: Japanese and English

## Preserved projects

- `projects/kuro-stream-kit-schedule-demo`
- `projects/kuro-stream-kit-thumbnail-real-demo`
- `projects/kuro-stream-kit-thumbnail-real-demo-en`
- `projects/kuro-stream-kit-sns-split-real-demo`
- `projects/kuro-stream-kit-sns-split-real-demo-en`

## Preserved capture packages

- `capture/schedule-demo-capture`
- `capture/thumbnail-demo-capture`
- `capture/thumbnail-demo-capture-en`
- `capture/sns-split-demo-capture`

`MIGRATION_MANIFEST.sha256` binds every migrated source file to its pre-copy SHA-256. Dependency trees, caches, logs, raw captures, render outputs, browser state, and private machine paths were excluded. Large deterministic sprites and approved final/review outputs are listed separately in `RELEASE_ASSET_CANDIDATES.sha256` and remain release-only artifacts.

No dependency installation or render was performed during this source-only migration. Static validation covers JSON parsing, JavaScript syntax, HTML asset references, exact source hashes, public-safety scans, video metadata, and the Git diff. Reproduction requires restoring the release-bound sprite assets to the HTML-referenced paths before rendering.
