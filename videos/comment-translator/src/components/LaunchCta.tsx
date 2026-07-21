import type { LaunchVariant } from "../content";
import { TOKENS } from "../tokens";
import { BrandMark } from "./BrandMark";

type LaunchCtaProps = {
  readonly variant: LaunchVariant;
};

export const LaunchCta = ({ variant }: LaunchCtaProps) => {
  const { copy, locale } = variant;

  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <BrandMark compact />
      <div
        style={{
          color: TOKENS.color.white,
          fontSize: locale === "en" ? 64 : 82,
          fontWeight: TOKENS.font.weightBlack,
          letterSpacing: -3,
          marginTop: 72,
          ...(locale === "en" ? { lineHeight: 1.15, maxWidth: 900, textAlign: "center" } : {}),
        }}
      >
        {copy.release}
      </div>
      <div
        style={{
          background: TOKENS.color.cyan,
          borderRadius: TOKENS.radius.medium,
          color: TOKENS.color.ink,
          fontSize: 54,
          fontWeight: TOKENS.font.weightBlack,
          marginTop: 34,
          padding: "25px 70px 29px",
        }}
      >
        {copy.action}
      </div>
      <div
        style={{
          color: TOKENS.color.cyan,
          fontSize: 32,
          fontWeight: TOKENS.font.weightBold,
          letterSpacing: 1.4,
          marginTop: 36,
        }}
      >
        {copy.creator}
      </div>
    </div>
  );
};
