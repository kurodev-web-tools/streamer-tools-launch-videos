# Kuro Live Comment Translator Launch Video Design System

This standalone composition implements the approved design in `docs/superpowers/specs/2026-07-17-comment-translator-x-launch-video-design.md`.

## 1. Principles

1. Show the value before explaining the roadmap.
2. Cyan means a real state change: connected, started, translated, or actionable.
3. Every claim is readable without audio.
4. The demo stays obviously product-like without containing real account data.

## 2. Tokens

Shared brand colors, font families, weights, and radii live in `src/tokens.ts`. Component-local layout values follow the spec's 8px spacing base, with narrow optical adjustments where Japanese type or button geometry requires them.

## 3. Typography

Use Zen Kaku Gothic New 700/900 for Japanese and product copy, with Arial as a fallback. Key copy is 54–82px; supporting copy is 32–38px.

## 4. Layout and depth

The intro and CTA use a dark, layered broadcast canvas with restrained cyan accents. The demo uses a high-contrast white workspace with a single bordered comment card. Tonal shifts and borders identify depth and active state without nondeterministic compositor effects.

## 5. Primitives and states

- `BrandMark`: compact and hero.
- `StatusPill`: connected/stopped/live.
- `StartControl`: idle/pressed/live.
- `CommentCard`: source-only/translated.
- `LaunchCta`: release/primary action/Creator note.

## 6. Motion

Frame-driven opacity, transform, and filter only. Each transition communicates entry, state change, or result. No flicker or decorative looping.

## 7. Accessibility

Silent-first; high contrast; large CJK text; color is never the only state cue. No flashing. All fixtures are short enough for mobile reading.

## 8. Accepted debt

The final X transcode cannot be validated locally. The rendered master is verified; a post-upload preview check remains a human publishing step.
