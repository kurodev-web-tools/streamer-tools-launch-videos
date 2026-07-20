import { Composition } from "remotion";
import { CommentTranslatorLaunch } from "./CommentTranslatorLaunch";
import { COMPOSITION_IDS } from "./compositions";
import { DEFAULT_LAUNCH_VARIANT, EN_LAUNCH_VARIANT } from "./content";
import { VIDEO_METADATA } from "./timeline";

export const RemotionRoot = () => (
  <>
    <Composition
      component={CommentTranslatorLaunch}
      defaultProps={{ variant: DEFAULT_LAUNCH_VARIANT }}
      durationInFrames={VIDEO_METADATA.durationInFrames}
      fps={VIDEO_METADATA.fps}
      height={VIDEO_METADATA.height}
      id={COMPOSITION_IDS.ja}
      width={VIDEO_METADATA.width}
    />
    <Composition
      component={CommentTranslatorLaunch}
      defaultProps={{ variant: EN_LAUNCH_VARIANT }}
      durationInFrames={VIDEO_METADATA.durationInFrames}
      fps={VIDEO_METADATA.fps}
      height={VIDEO_METADATA.height}
      id={COMPOSITION_IDS.en}
      width={VIDEO_METADATA.width}
    />
  </>
);
