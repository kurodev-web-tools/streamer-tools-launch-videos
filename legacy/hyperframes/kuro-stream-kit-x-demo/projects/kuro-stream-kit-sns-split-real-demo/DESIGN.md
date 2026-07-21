# SNS Split Image Maker Real Demo Design

## Overview

This is a practical post-launch X demo for Kuro Stream Kit. The captured product screen stays large and readable. Motion is limited to the real operation sprite, broad focus boxes, short ratio notes, and a restrained closing card.

## Colors

- Background: `#F7F9FA`
- Surface: `#FFFFFF`
- Text: `#101827`
- Muted Text: `#677487`
- Primary: `#008A84`
- Primary Strong: `#00756F`
- Primary Soft: `#DFF6F3`
- Border: `#DAE2E5`
- Dark Surface: `#081117`

## Typography

Use Noto Sans JP with system UI fallback. Captions use large, bold Japanese text. Labels stay short so they can be swapped to English in `subtitles.js`.

## Rules

- Keep the real browser operation visible.
- Do not use synthetic mouse pointers.
- Use broad highlights instead of pixel-perfect target boxes.
- Keep one short subtitle message per screen.
- Ratio details must come from `lib/sns-split-image-maker.ts` or the rendered UI copy.
