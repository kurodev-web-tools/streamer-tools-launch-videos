import { describe, expect, it } from "vitest";
import { EN_LAUNCH_COPY, getEmptyStateCopy, JA_LAUNCH_COPY } from "./content";
import { CTA_FADE, getLaunchVideoContract, TIMELINE } from "./timeline";

describe("launch video contract", () => {
  it("defines a 15-second square composition when loaded", () => {
    // Given: the approved X launch-video format
    // When: the deterministic composition contract is loaded
    const contract = getLaunchVideoContract();

    // Then: metadata matches 1080 square, 30fps, and 15 seconds
    expect(contract).toMatchObject({
      fps: 30,
      width: 1080,
      height: 1080,
      durationInFrames: 450,
    });
  });

  it("keeps every storyboard scene ordered without gaps when loaded", () => {
    // Given: the approved six-scene storyboard
    // When: scene boundaries are read
    const { scenes } = getLaunchVideoContract();

    // Then: every interval ends where the next begins and covers the full render
    expect(scenes).toEqual([
      { id: "hook", from: 0, to: 60 },
      { id: "start", from: 60, to: 150 },
      { id: "source", from: 150, to: 270 },
      { id: "translation", from: 270, to: 330 },
      { id: "positioning", from: 330, to: 390 },
      { id: "cta", from: 390, to: 450 },
    ]);
  });

  it("changes the empty-state message only after an explicit Start", () => {
    // Given: the Japanese session has an explicit stopped/live state
    // When: empty-state copy is requested for both states
    const beforeStart = getEmptyStateCopy(JA_LAUNCH_COPY, false);
    const afterStart = getEmptyStateCopy(JA_LAUNCH_COPY, true);

    // Then: the UI never claims Start is still required after the session is live
    expect(beforeStart).toBe(JA_LAUNCH_COPY.idleHint);
    expect(afterStart).toBe(JA_LAUNCH_COPY.waiting);
  });

  it("uses the selected locale for the stopped and live empty states", () => {
    // Given: an English session with the same explicit stopped/live state model
    // When: empty-state copy is requested for both states
    const beforeStart = getEmptyStateCopy(EN_LAUNCH_COPY, false);
    const afterStart = getEmptyStateCopy(EN_LAUNCH_COPY, true);

    // Then: both messages come from the selected English bundle
    expect(beforeStart).toBe(EN_LAUNCH_COPY.idleHint);
    expect(afterStart).toBe(EN_LAUNCH_COPY.waiting);
  });

  it("locks explicit Start, source-before-translation, and the 14-frame CTA fade", () => {
    expect(TIMELINE.start.pressFrom).toBeLessThan(TIMELINE.start.pressPeak);
    expect(TIMELINE.start.pressPeak).toBeLessThan(TIMELINE.start.activeFrom);
    expect(TIMELINE.start.activeFrom).toBeLessThan(TIMELINE.source.from);
    expect(TIMELINE.source.from).toBeLessThan(TIMELINE.translation.from);
    expect(CTA_FADE).toEqual({ from: TIMELINE.cta.from - 10, to: TIMELINE.cta.from + 4 });
    expect(CTA_FADE.to - CTA_FADE.from).toBe(14);
  });
});
