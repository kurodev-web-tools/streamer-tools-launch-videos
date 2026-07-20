import { VISIBLE_COPY } from "./content";

export const VIDEO_METADATA = {
  durationInFrames: 450,
  fps: 30,
  height: 1080,
  width: 1080,
} as const;

export const SCENES = [
  { id: "hook", from: 0, to: 60 },
  { id: "start", from: 60, to: 150 },
  { id: "source", from: 150, to: 270 },
  { id: "translation", from: 270, to: 330 },
  { id: "positioning", from: 330, to: 390 },
  { id: "cta", from: 390, to: 450 },
] as const;

export const TIMELINE = {
  hook: SCENES[0],
  start: {
    ...SCENES[1],
    pressFrom: 92,
    pressPeak: 102,
    activeFrom: 108,
  },
  source: SCENES[2],
  translation: SCENES[3],
  positioning: SCENES[4],
  cta: SCENES[5],
} as const;

export const CTA_FADE = {
  from: TIMELINE.cta.from - 10,
  to: TIMELINE.cta.from + 4,
} as const;

export const getLaunchVideoContract = () => ({
  ...VIDEO_METADATA,
  scenes: SCENES,
  copy: VISIBLE_COPY,
});

export const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

export const progressBetween = (frame: number, from: number, to: number): number =>
  clamp01((frame - from) / (to - from));
