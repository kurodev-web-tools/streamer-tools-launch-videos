import { interpolate } from "remotion";
import type { LaunchCopy } from "../content";
import { TIMELINE } from "../timeline";
import { TOKENS } from "../tokens";

type StartControlProps = {
  readonly copy: LaunchCopy;
  readonly frame: number;
  readonly live: boolean;
};

export const StartControl = ({ copy, frame, live }: StartControlProps) => {
  const pressProgress = interpolate(
    frame,
    [TIMELINE.start.pressFrom, TIMELINE.start.pressPeak, TIMELINE.start.activeFrom],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <button
      type="button"
      style={{
        background: live ? TOKENS.color.canvasRaised : TOKENS.color.cyan,
        border: 0,
        borderRadius: TOKENS.radius.medium,
        color: live ? TOKENS.color.cyan : TOKENS.color.ink,
        fontFamily: TOKENS.font.family,
        fontSize: 36,
        fontWeight: TOKENS.font.weightBlack,
        marginTop: 34,
        padding: "24px 36px",
        transform: pressProgress > 0 ? `scale(${1 - pressProgress * 0.04})` : "none",
        width: "100%",
      }}
    >
      {live ? copy.activeSession : copy.start}
    </button>
  );
};
