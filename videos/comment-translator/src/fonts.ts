import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

const FONT_FACES = [
  { source: staticFile("fonts/zen-kaku-gothic-new-700.woff2"), weight: "700" },
  { source: staticFile("fonts/zen-kaku-gothic-new-900.woff2"), weight: "900" },
] as const;

const fontLoadHandle = delayRender("Load Kuro launch-video fonts", {
  retries: 3,
  timeoutInMilliseconds: 60_000,
});

const loadBrandFonts = async (): Promise<void> => {
  const faces = FONT_FACES.map(
    ({ source, weight }) => new FontFace("Kuro Zen Kaku", `url(${source})`, { style: "normal", weight }),
  );

  const loadedFaces = await Promise.all(faces.map((face) => face.load()));
  for (const face of loadedFaces) {
    document.fonts.add(face);
  }
  await document.fonts.ready;
  continueRender(fontLoadHandle);
};

loadBrandFonts().catch((error: unknown) => {
  if (error instanceof Error) {
    cancelRender(error);
    return;
  }
  cancelRender(new Error("Unknown font loading failure"));
});
