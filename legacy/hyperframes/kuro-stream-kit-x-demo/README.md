# Kuro Stream Kit X demo archive

This directory preserves the editable HyperFrames source used for the Japanese and English Kuro Stream Kit X launch demos:

- Schedule Calendar
- Thumbnail Creator
- SNS Split Tool

The five projects under `projects/` use the pinned command `hyperframes@0.6.20`. The four packages under `capture/` preserve the Playwright capture and sprite-generation tooling used to create the real-product frame inputs.

Large captured-frame sprites, final MP4s, and post/review images are intentionally not tracked in Git. `RELEASE_ASSET_CANDIDATES.sha256` records their publication names, byte sizes, hashes, and repository-relative original output paths. They may be published only after this source PR merges and a separate release-publication approval is given.

This is a preservation archive. New launch-video work belongs in a standalone Remotion package under `videos/`.
