module.exports = {
  testDir: ".",
  testMatch: /.*\.spec\.js/,
  timeout: 140000,
  use: {
    viewport: { width: 1920, height: 1080 },
    video: { mode: "on", size: { width: 1920, height: 1080 } },
    launchOptions: { channel: "chrome", slowMo: 70 },
    locale: process.env.SNS_SPLIT_DEMO_LOCALE || "ja-JP",
    extraHTTPHeaders: {
      "Accept-Language": (process.env.SNS_SPLIT_DEMO_LOCALE || "ja-JP").toLowerCase().startsWith("en")
        ? "en-US,en;q=0.9"
        : "ja-JP,ja;q=0.9"
    },
    acceptDownloads: true
  }
};
