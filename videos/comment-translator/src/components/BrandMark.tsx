import type { CSSProperties } from "react";
import { Img, staticFile } from "remotion";
import { TOKENS } from "../tokens";

type BrandMarkProps = {
  readonly compact?: boolean;
};

export const BrandMark = ({ compact = false }: BrandMarkProps) => {
  const iconSize = compact ? 72 : 150;
  const textSize = compact ? 36 : 42;
  const style = {
    alignItems: "center",
    display: "flex",
    gap: compact ? 20 : 28,
  } satisfies CSSProperties;

  return (
    <div style={style}>
      <Img
        src={staticFile("kuro-icon.png")}
        style={{ borderRadius: compact ? 18 : 34, height: iconSize, width: iconSize }}
      />
      <div>
        <div
          style={{
            color: TOKENS.color.white,
            fontSize: textSize,
            fontWeight: TOKENS.font.weightBlack,
            letterSpacing: -1.2,
            lineHeight: 1.08,
          }}
        >
          Kuro Stream Kit
        </div>
        <div
          style={{
            color: TOKENS.color.cyan,
            fontSize: 32,
            fontWeight: TOKENS.font.weightBold,
            letterSpacing: 1.2,
            marginTop: 8,
          }}
        >
          LIVE COMMENT TRANSLATOR
        </div>
      </div>
    </div>
  );
};
