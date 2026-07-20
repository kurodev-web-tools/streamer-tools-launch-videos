import { type ComponentProps, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import type { CommentTranslatorLaunch } from "./CommentTranslatorLaunch";
import { DemoWorkspace } from "./components/DemoWorkspace";
import { LaunchCta } from "./components/LaunchCta";
import { StartControl } from "./components/StartControl";
import * as content from "./content";
import {
  DEFAULT_LAUNCH_VARIANT,
  EN_LAUNCH_COPY,
  EN_LAUNCH_VARIANT,
  JA_LAUNCH_COPY,
  JA_LAUNCH_VARIANT,
  type LaunchVariant,
} from "./content";
import { TIMELINE } from "./timeline";

vi.mock("./components/BrandMark", () => ({
  BrandMark: () => createElement("span", { "data-testid": "brand-mark" }),
}));

const renderWorkspace = (variant: LaunchVariant, frame: number): string =>
  renderToStaticMarkup(createElement(DemoWorkspace, { variant, frame }));

const translationStyle = (rendered: string, translation: string): string => {
  const end = rendered.indexOf(`>${translation}</div>`);
  const start = rendered.lastIndexOf('<div style="', end);
  return start >= 0 && end >= 0 ? rendered.slice(start, end) : "";
};

describe("shared launch component copy routing", () => {
  it("renders English workspace state, badge, and fixture direction from one copy bundle", () => {
    const rendered = renderWorkspace(EN_LAUNCH_VARIANT, TIMELINE.source.from + 20);

    expect(rendered).toContain(EN_LAUNCH_COPY.connected);
    expect(rendered).toContain(EN_LAUNCH_COPY.live);
    expect(rendered).toContain(EN_LAUNCH_COPY.activeSession);
    expect(rendered).toContain(EN_LAUNCH_COPY.sourceLanguageBadge);
    expect(rendered).toContain(EN_LAUNCH_COPY.source);
    expect(rendered).toContain(EN_LAUNCH_COPY.translation);
    expect(rendered).not.toContain(JA_LAUNCH_COPY.connected);
    expect(rendered).not.toContain(JA_LAUNCH_COPY.source);
  });

  it("renders Japanese stopped state and no-autostart hint before the active frame", () => {
    const rendered = renderWorkspace(JA_LAUNCH_VARIANT, TIMELINE.start.pressFrom - 1);

    expect(rendered).toContain(JA_LAUNCH_COPY.connected);
    expect(rendered).toContain(JA_LAUNCH_COPY.stopped);
    expect(rendered).toContain(JA_LAUNCH_COPY.start);
    expect(rendered).toContain(JA_LAUNCH_COPY.idleHint);
    expect(rendered).not.toContain(EN_LAUNCH_COPY.connected);
    expect(rendered).not.toContain(EN_LAUNCH_COPY.stopped);
    expect(rendered).not.toContain(EN_LAUNCH_COPY.start);
    expect(rendered).not.toContain(EN_LAUNCH_COPY.idleHint);
  });

  it("keeps the Japanese translation at 40px and fits the English phrase at 32px", () => {
    const japanese = renderWorkspace(JA_LAUNCH_VARIANT, TIMELINE.translation.from + 15);
    const english = renderWorkspace(EN_LAUNCH_VARIANT, TIMELINE.translation.from + 15);

    expect(translationStyle(japanese, JA_LAUNCH_COPY.translation)).toContain("font-size:40px");
    expect(translationStyle(english, EN_LAUNCH_COPY.translation)).toContain("font-size:32px");
    expect(english).toContain("Watching from Canada! Your stream is so much fun!");
  });

  it("renders each locale's active Start control from the supplied copy", () => {
    const english = renderToStaticMarkup(
      createElement(StartControl, { copy: EN_LAUNCH_COPY, frame: TIMELINE.start.activeFrom, live: true }),
    );
    const japanese = renderToStaticMarkup(
      createElement(StartControl, { copy: JA_LAUNCH_COPY, frame: TIMELINE.start.activeFrom, live: true }),
    );

    expect(english).toContain(EN_LAUNCH_COPY.activeSession);
    expect(english).not.toContain(JA_LAUNCH_COPY.activeSession);
    expect(japanese).toContain(JA_LAUNCH_COPY.activeSession);
    expect(japanese).not.toContain(EN_LAUNCH_COPY.activeSession);
  });

  it("renders the selected locale CTA copy without the other locale's claims", () => {
    const rendered = renderToStaticMarkup(createElement(LaunchCta, { variant: EN_LAUNCH_VARIANT }));

    expect(rendered).toContain(EN_LAUNCH_COPY.release);
    expect(rendered).toContain(EN_LAUNCH_COPY.action);
    expect(rendered).toContain(EN_LAUNCH_COPY.creator);
    expect(rendered).not.toContain(JA_LAUNCH_COPY.release);
    expect(rendered).not.toContain(JA_LAUNCH_COPY.action);
    expect(rendered).not.toContain(JA_LAUNCH_COPY.creator);
  });

  it("keeps one readonly locale variant authority and defaults it to Japanese", () => {
    const expectedVariants = {
      ja: { locale: "ja", copy: JA_LAUNCH_COPY },
      en: { locale: "en", copy: EN_LAUNCH_COPY },
    } as const;

    expect(Reflect.get(content, "LAUNCH_VARIANTS")).toEqual(expectedVariants);
    expect(Reflect.get(content, "DEFAULT_LAUNCH_VARIANT")).toEqual(expectedVariants.ja);
    expect(DEFAULT_LAUNCH_VARIANT).toBe(JA_LAUNCH_VARIANT);
    expect(DEFAULT_LAUNCH_VARIANT.copy).toBe(JA_LAUNCH_COPY);
  });

  it("exposes only the optional variant prop on the shared composition", () => {
    expectTypeOf<ComponentProps<typeof CommentTranslatorLaunch>>().toEqualTypeOf<{
      readonly variant?: LaunchVariant;
    }>();
  });
});
