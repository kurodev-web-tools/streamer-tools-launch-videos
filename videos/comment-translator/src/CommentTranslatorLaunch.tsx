import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BrandMark } from "./components/BrandMark";
import { DemoWorkspace } from "./components/DemoWorkspace";
import { LaunchCta } from "./components/LaunchCta";
import { DEFAULT_LAUNCH_VARIANT, type LaunchVariant } from "./content";
import "./fonts";
import { CTA_FADE, TIMELINE } from "./timeline";
import { TOKENS } from "./tokens";

export type CommentTranslatorLaunchProps = {
  readonly variant?: LaunchVariant;
};

const sceneOpacity = (frame: number, from: number, to: number): number =>
  interpolate(frame, [from, from + 10, to - 10, to], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const CommentTranslatorLaunch = ({
  variant = DEFAULT_LAUNCH_VARIANT,
}: CommentTranslatorLaunchProps) => {
  const { copy, locale } = variant;
  const frame = useCurrentFrame();
  const hookOpacity = interpolate(
    frame,
    [TIMELINE.hook.from, TIMELINE.hook.from + 8, TIMELINE.hook.to - 12, TIMELINE.hook.to + 2],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const workspaceOpacity = sceneOpacity(frame, TIMELINE.start.from - 12, TIMELINE.translation.to + 8);
  const positioningOpacity = sceneOpacity(frame, TIMELINE.positioning.from - 10, TIMELINE.cta.from + 10);
  const ctaOpacity = interpolate(frame, [CTA_FADE.from, CTA_FADE.to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, ${TOKENS.color.canvasRaised} 0%, ${TOKENS.color.canvas} 62%)`,
        color: TOKENS.color.white,
        fontFamily: TOKENS.font.family,
        overflow: "hidden",
      }}
    >
      {frame < TIMELINE.hook.to + 10 ? (
        <AbsoluteFill
          style={{
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
            opacity: hookOpacity,
            padding: 96,
          }}
        >
          <div style={{ alignItems: "center", display: "flex", flexDirection: "column" }}>
            <BrandMark />
            <div
              style={{
                color: TOKENS.color.white,
                fontSize: 70,
                fontWeight: TOKENS.font.weightBlack,
                letterSpacing: -2.5,
                lineHeight: 1.25,
                marginTop: 74,
                textAlign: "center",
              }}
            >
              {copy.hookLead}
              <br />
              <span style={{ color: TOKENS.color.cyan }}>{copy.hookAccent}</span>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= TIMELINE.start.from - 20 && frame < TIMELINE.translation.to + 15 ? (
        <AbsoluteFill style={{ opacity: workspaceOpacity, padding: 76 }}>
          <DemoWorkspace frame={frame} variant={variant} />
        </AbsoluteFill>
      ) : null}
      {frame >= TIMELINE.positioning.from - 18 && frame < TIMELINE.cta.from + 18 ? (
        <AbsoluteFill
          style={{
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
            opacity: positioningOpacity,
            padding: 80,
          }}
        >
          <div
            style={{
              color: TOKENS.color.white,
              fontSize: locale === "en" ? 68 : 82,
              fontWeight: TOKENS.font.weightBlack,
              letterSpacing: -3.5,
              ...(locale === "en" ? { maxWidth: 900 } : {}),
              textAlign: "center",
            }}
          >
            {copy.positioning}
            <div
              style={{
                background: TOKENS.color.cyan,
                borderRadius: TOKENS.radius.pill,
                height: 8,
                margin: "30px auto 0",
                width: 280,
              }}
            />
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= TIMELINE.cta.from - 12 ? (
        <AbsoluteFill
          style={{
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
            opacity: ctaOpacity,
            padding: 72,
          }}
        >
          <LaunchCta variant={variant} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
