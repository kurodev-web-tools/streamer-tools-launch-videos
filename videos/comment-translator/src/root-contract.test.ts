import { describe, expect, it } from "vitest";
import { COMPOSITION_IDS } from "./compositions";

describe("Remotion composition registry", () => {
  it("locks the independent Japanese and English composition IDs", () => {
    expect(COMPOSITION_IDS).toEqual({
      ja: "CommentTranslatorFreeLaunch",
      en: "CommentTranslatorFreeLaunchEn",
    });
  });
});
