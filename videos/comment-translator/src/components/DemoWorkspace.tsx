import type { CSSProperties } from "react";
import { interpolate } from "remotion";
import { getEmptyStateCopy, type LaunchCopy, type LaunchVariant } from "../content";
import { TIMELINE } from "../timeline";
import { TOKENS } from "../tokens";
import { StartControl } from "./StartControl";

type DemoWorkspaceProps = {
  readonly frame: number;
  readonly variant: LaunchVariant;
};

const StatusPill = ({ live, copy }: { readonly live: boolean; readonly copy: LaunchCopy }) => (
  <div
    style={{
      alignItems: "center",
      background: live ? TOKENS.color.cyanSoft : TOKENS.color.surface,
      border: `2px solid ${live ? TOKENS.color.cyanStrong : TOKENS.color.inkMuted}`,
      borderRadius: TOKENS.radius.pill,
      color: live ? TOKENS.color.ink : TOKENS.color.inkMuted,
      display: "flex",
      fontSize: 32,
      fontWeight: TOKENS.font.weightBold,
      gap: 12,
      padding: "12px 22px",
    }}
  >
    <span
      style={{
        background: live ? TOKENS.color.success : TOKENS.color.inkMuted,
        borderRadius: TOKENS.radius.pill,
        height: 14,
        width: 14,
      }}
    />
    {live ? copy.live : copy.stopped}
  </div>
);

const CommentCard = ({ frame, variant }: DemoWorkspaceProps) => {
  const { copy, locale } = variant;
  const sourceProgress = interpolate(frame, [TIMELINE.source.from, TIMELINE.source.from + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translationProgress = interpolate(
    frame,
    [TIMELINE.translation.from, TIMELINE.translation.from + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const scan = interpolate(frame, [TIMELINE.translation.from, TIMELINE.translation.from + 30], [-550, 550], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        background: TOKENS.color.surfaceStrong,
        border: `2px solid ${TOKENS.color.cyanSoft}`,
        borderRadius: TOKENS.radius.medium,
        opacity: sourceProgress,
        overflow: "hidden",
        padding: 34,
        position: "relative",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", gap: 16 }}>
        <span
          style={{
            background: TOKENS.color.cyanSoft,
            borderRadius: TOKENS.radius.small,
            color: TOKENS.color.ink,
            fontSize: 32,
            fontWeight: TOKENS.font.weightBlack,
            padding: "8px 13px",
          }}
        >
          {copy.sourceLanguageBadge}
        </span>
        <span style={{ color: TOKENS.color.inkMuted, fontSize: 32, fontWeight: TOKENS.font.weightBold }}>
          {copy.fixtureName}
        </span>
      </div>
      <div
        style={{ color: TOKENS.color.ink, fontSize: 38, fontWeight: TOKENS.font.weightBold, marginTop: 22 }}
      >
        {copy.source}
      </div>
      <div
        style={{
          borderTop: `2px solid ${TOKENS.color.cyanSoft}`,
          color: TOKENS.color.ink,
          fontSize: locale === "en" ? 32 : 40,
          fontWeight: TOKENS.font.weightBlack,
          marginTop: 28,
          opacity: translationProgress,
          paddingTop: 24,
          position: "relative",
        }}
      >
        {copy.translation}
      </div>
      <div
        style={{
          background: `linear-gradient(90deg, transparent, ${TOKENS.color.cyan}, transparent)`,
          height: 4,
          left: "50%",
          opacity: frame >= TIMELINE.translation.from && frame <= TIMELINE.translation.from + 34 ? 0.9 : 0,
          position: "absolute",
          top: 0,
          transform: `translateX(${scan}px)`,
          width: 300,
        }}
      />
    </div>
  );
};

export const DemoWorkspace = ({ frame, variant }: DemoWorkspaceProps) => {
  const { copy } = variant;
  const live = frame >= TIMELINE.start.activeFrom;
  const panelStyle = {
    background: TOKENS.color.surface,
    border: `2px solid ${TOKENS.color.cyanSoft}`,
    borderRadius: TOKENS.radius.large,
    padding: 42,
  } satisfies CSSProperties;

  return (
    <div style={panelStyle}>
      <div style={{ alignItems: "center", display: "flex", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: TOKENS.color.inkMuted, fontSize: 32, fontWeight: TOKENS.font.weightBold }}>
            Kuro Live Comment Translator
          </div>
          <div style={{ alignItems: "center", display: "flex", gap: 12, marginTop: 14 }}>
            <span
              style={{
                alignItems: "center",
                background: TOKENS.color.youtube,
                borderRadius: 10,
                color: TOKENS.color.white,
                display: "flex",
                fontSize: 32,
                fontWeight: TOKENS.font.weightBlack,
                height: 42,
                justifyContent: "center",
                width: 58,
              }}
            >
              ▶
            </span>
            <span style={{ color: TOKENS.color.ink, fontSize: 34, fontWeight: TOKENS.font.weightBlack }}>
              {copy.connected}
            </span>
          </div>
        </div>
        <StatusPill copy={copy} live={live} />
      </div>
      <StartControl copy={copy} frame={frame} live={live} />
      <div style={{ marginTop: 34, minHeight: 260 }}>
        {frame >= TIMELINE.source.from ? (
          <CommentCard frame={frame} variant={variant} />
        ) : (
          <div
            style={{
              border: `2px dashed ${TOKENS.color.cyanSoft}`,
              borderRadius: TOKENS.radius.medium,
              color: TOKENS.color.inkMuted,
              fontSize: 32,
              fontWeight: TOKENS.font.weightBold,
              padding: 52,
              textAlign: "center",
            }}
          >
            {getEmptyStateCopy(copy, live)}
          </div>
        )}
      </div>
    </div>
  );
};
