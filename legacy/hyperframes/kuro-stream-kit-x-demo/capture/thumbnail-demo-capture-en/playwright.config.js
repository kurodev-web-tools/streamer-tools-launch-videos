module.exports = {
  testDir: ".",
  testMatch: /.*\.spec\.js/,
  timeout: 120000,
  use: {
    viewport: { width: 1920, height: 1080 },
    video: { mode: "on", size: { width: 1920, height: 1080 } },
    launchOptions: { channel: "chrome" },
    acceptDownloads: true
  }
};
