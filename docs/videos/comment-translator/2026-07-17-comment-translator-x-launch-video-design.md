# Comment Translator X Launch Video Design

> **Archival migration notice:** This is a completed historical plan/spec from `kurodev-web-tools/tool-portal`. References to the old product branch, `task.md`, `app/icon.png`, and product-repository paths or commands are historical evidence only and are not executable instructions in this repository. The current source is `videos/comment-translator`; the current workflow is `docs/superpowers/plans/2026-07-21-initial-video-migration.md`, with provenance in `videos/comment-translator/SOURCE.md`.

## Goal

XでのFree版公開告知に添付する、15秒・正方形の無音動画を制作する。初見の配信者が「海外コメントが日本語で読める」ことを数秒で理解でき、Free版の利用とCreator版の事前登録へ関心をつなげられることを成功条件とする。

## Locked decisions

- 1080 x 1080、30fps、450 frames、MP4/H.264。
- 実アカウント画面は録画せず、Remotion内のサニタイズ済みデモUIだけを使う。
- 既存の `app/icon.png` とKuro Stream Kitの黒・白・シアンを使う。
- 動画内に価格を入れない。
- 音声、BGM、実ユーザー名、実コメント、アカウント情報を含めない。
- Creator版は小さく「事前登録受付中」とだけ示し、未提供機能を実装済みのように見せない。
- 投稿、commit、push、PR作成は本制作の範囲外。

## Storyboard

| Time | Purpose | Visible content |
| --- | --- | --- |
| 0–2s | 問題提起 | Kアイコン、`海外コメント、見逃していませんか？` |
| 2–5s | 操作の簡単さ | YouTube接続済み、停止中、Startボタンを押す演出 |
| 5–9s | 原文の到着 | 架空コメント `Hello from Canada! Your stream is fun!` |
| 9–11s | 価値の可視化 | `カナダから見ています！配信楽しいです！` が原文直下に確定 |
| 11–13s | ポジショニング | `読むためのFree。` |
| 13–15s | CTA | `Free版公開`、`無料で試す`、`Creator事前登録受付中` |

## Design system

### Direction

黒い配信空間から明るい実用UIへ切り替わる「neon broadcast utility」。シアンは装飾ではなく、接続・開始・翻訳確定・CTAという状態変化だけを示す。記憶に残る瞬間は、英語コメントの直下へ日本語訳が走査光とともに確定する場面。

### Tokens

- `canvas`: `#05080d`
- `canvasRaised`: `#0a121b`
- `surface`: `#f7fbfd`
- `surfaceStrong`: `#ffffff`
- `ink`: `#07111c`
- `inkMuted`: `#607181`
- `cyan`: `#26e6f2`
- `cyanStrong`: `#00bfd1`
- `cyanSoft`: `#dffbff`
- `youtube`: `#ff0033`
- `success`: `#10b981`
- base spacing: 8px; radii: 16px / 24px / 40px.
- typography: bundled Zen Kaku Gothic New 700/900; Latin fallback Arial.

### Primitives

- `BrandMark`: K icon plus product name; intro and CTA states.
- `StatusPill`: connected, stopped, live states with text and dot.
- `StartControl`: stopped and active states; pointer-free pressed feedback.
- `CommentCard`: source-only and translated states.
- `CtaPanel`: release label, primary action, Creator preregistration note.

### Motion

- All motion is frame-deterministic and uses opacity, transform, and filter only.
- Scene transitions use 8–14 frame fades with restrained scale or vertical travel.
- Start changes state once; it never suggests auto-start.
- Translation reveal follows the source comment and cannot appear before it.
- Reduced-motion is not a runtime preference in a rendered video; rapid flashes and high-frequency flicker are prohibited by design.

## Personas and accessibility

- Primary: mobile X timeline viewer, audio muted, 1–3 seconds of initial attention.
- Stress context: small screen, bright environment, Japanese-first reading, no product knowledge.
- Essential meaning must be carried by text, not sound or color alone.
- Body text remains at least 32px in the 1080px composition; key copy is 54–82px.
- White/dark and dark/light combinations target WCAG AA contrast; cyan is paired with labels or icons.
- No flashing content or motion faster than needed to communicate state.

## Privacy and claims boundary

All names and content are deterministic fixtures. The video must not import browser state, network data, OAuth state, provider metadata, or production screenshots. `Creator事前登録受付中` is the only future-facing claim in the video.

## Verification

- Contract tests confirm composition dimensions, duration, scene boundaries, copy, and fixture-only content.
- TypeScript and lint checks pass.
- Remotion renders the full MP4 and still frames near every scene boundary.
- Visual QA checks text clipping, hierarchy, temporal order, brand consistency, sanitization, and CTA legibility.
- `ffprobe` confirms square H.264 output at 30fps and approximately 15 seconds.

## English companion variant

### Goal and preservation boundary

日本語版を削除・上書きせず、同じ15秒構成を英語圏向けにローカライズした別Compositionと別MP4を追加する。日本語版のComposition ID、コピー、デモ方向、MP4パスは変更しない。

### Output contract

- Composition ID: `CommentTranslatorFreeLaunchEn`
- MP4: `out/comment-translator-free-launch-en.mp4`
- 1080 x 1080、30fps、450 frames、MP4/H.264、音声なし。
- タイムライン、色、ブランド、レイアウト、Start演出、14-frame CTA fadeは日本語版と共有する。

### English storyboard copy

| Time | Purpose | Visible content |
| --- | --- | --- |
| 0–2s | Problem | line 1 `Missing comments from`; cyan line 2 `overseas viewers?` |
| 2–5s | Explicit Start | `YouTube connected`, `Stopped`, `Start translation`, `Press Start to begin` |
| 5–9s | Japanese source | language badge `JA`; fixture name `Demo Viewer`; `カナダから見ています！配信楽しいです！` |
| 9–11s | English translation | `Watching from Canada! Your stream is so much fun!` |
| 11–13s | Positioning | `Read global comments. Free.` |
| 13–15s | CTA | `Free version now available`, `Try it free`, `Creator early access registration open` |

After Start, the exact visible state strings are `Translating`, `●  Translation session active`, and `Waiting for comments…`. Every locale-sensitive visible string, including the source-language badge and hook line split, belongs to the typed locale content object; shared components must not hardcode Japanese or English UI copy.

### Architecture

- Locale-specific copy is represented by a readonly typed content contract rather than duplicated scene components.
- The shared composition accepts one locale content object and renders the existing primitives and timeline unchanged.
- `Root.tsx` registers the existing Japanese composition and the new English composition independently.
- Render scripts use distinct filenames so the English render cannot overwrite the Japanese master.
- The English hook uses the approved two-line split above. English positioning and release copy may use locale-specific font sizes within the existing 54–82px key-copy range and an explicit max width, but scene geometry, safe-area padding, and component hierarchy remain shared.

### Claims, privacy, and verification

- English copy contains no price, URL, contact data, account information, provider metadata, or claim that Creator features are already available.
- The Japanese source and English translation are deterministic fixtures; no browser, network, OAuth, or production data is read.
- Contract tests assert both locale bundles, both Composition IDs, Japanese preservation, fixture direction, complete locale-field coverage, and forbidden publication patterns.
- Before implementation, record SHA-256 for the accepted Japanese MP4 and the nine accepted Japanese review stills. The English-only render command must not invoke the Japanese render or overwrite any Japanese artifact; the Japanese MP4 SHA-256 must remain identical afterward.
- The accepted Japanese still baseline is exactly: `out/frames/review-001.png` = frame 15, `review-002.png` = 75, `review-003.png` = 135, `review-004.png` = 165, `review-005.png` = 285, `review-006.png` = 345, `review-007.png` = 405, `review-008.png` = 440, and `review-009.png` = 449. No `final-*`, `direct-*`, or other still set is a preservation baseline.
- After the shared-component refactor, render fresh Japanese regression stills for those same nine frames into a separate temporary evidence directory. Pixel-compare each file with its exact accepted Japanese counterpart and require zero visual drift before completing the English variant.
- Both compositions must remain discoverable. The preserved Japanese MP4 and new English MP4 receive metadata/decode checks; the English MP4 receives fresh boundary-frame visual QA and full browser playback.
