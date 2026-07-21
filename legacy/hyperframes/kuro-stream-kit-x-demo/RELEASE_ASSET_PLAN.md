# Post-merge release asset plan

These artifacts remain outside Git history. After the source PR merges, a separate approved release task should:

1. bind a new public GitHub Release tag to the exact merged commit;
2. stage the 5 sprites, 6 final MP4s, and 24 review/post images using the publication names in `RELEASE_ASSET_CANDIDATES.sha256`;
3. re-run SHA-256, video metadata, secret/private-identifier, and final upload-set checks;
4. upload the candidate manifest and verification record with the assets;
5. verify the downloadable assets and hashes from the published Release.

The six final videos were independently read with `ffprobe` during migration:

| Publication asset | Video metadata |
| --- | --- |
| `kuro-stream-kit-schedule-demo-ja.mp4` | H.264, 1920x1080, 30 fps, 29.0 s |
| `kuro-stream-kit-schedule-demo-en.mp4` | H.264, 1920x1080, 30 fps, 29.0 s |
| `kuro-stream-kit-thumbnail-demo-ja.mp4` | H.264, 1920x1080, 30 fps, 25.5 s |
| `kuro-stream-kit-thumbnail-demo-en.mp4` | H.264, 1920x1080, 30 fps, 25.5 s |
| `kuro-stream-kit-sns-split-demo-ja.mp4` | H.264, 1920x1080, 30 fps, 33.0 s |
| `kuro-stream-kit-sns-split-demo-en.mp4` | H.264, 1920x1080, 30 fps, 33.0 s |

Release creation and deletion of the original product-repository worktree or outputs are not part of this source migration.
