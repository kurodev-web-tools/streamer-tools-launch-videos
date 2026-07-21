const { chromium } = require("@playwright/test");
const http = require("http");
const fs = require("fs");
const path = require("path");

(async () => {
  const videoPath = path.resolve("test-results/schedule-demo-schedule-calendar-real-operation-demo/video.webm").replace(/\\/g, "/");
  const videoBuffer = fs.readFileSync(videoPath);
  const server = http.createServer((request, response) => {
    if (request.url === "/video.webm") {
      response.writeHead(200, {
        "Content-Type": "video/webm",
        "Content-Length": videoBuffer.length,
        "Accept-Ranges": "bytes"
      });
      response.end(videoBuffer);
      return;
    }
    response.writeHead(404);
    response.end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const html = `
    <!doctype html>
    <html>
      <body style="margin:0;background:#222">
        <video id="v" src="http://127.0.0.1:${port}/video.webm" muted playsinline style="width:960px;height:540px;background:white"></video>
        <script>
          const v = document.getElementById("v");
          v.addEventListener("loadedmetadata", () => {
            v.currentTime = Math.min(8, Math.max(0, v.duration - 1));
          });
        </script>
      </body>
    </html>
  `;
  const browser = await chromium.launch({ headless: true, channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  page.on("console", (message) => console.log(`console:${message.type()}:${message.text()}`));
  await page.setContent(html, { waitUntil: "domcontentloaded" });
  const state = await page.locator("#v").evaluate((video) => ({
    currentSrc: video.currentSrc,
    networkState: video.networkState,
    readyState: video.readyState,
    error: video.error ? { code: video.error.code, message: video.error.message } : null
  }));
  console.log(JSON.stringify(state));
  await page.locator("#v").evaluate((video) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("video metadata timeout")), 15000);
    video.addEventListener("seeked", () => {
      clearTimeout(timer);
      resolve();
    }, { once: true });
  }));
  const duration = await page.locator("#v").evaluate((video) => video.duration);
  console.log(`duration=${duration}`);
  await page.screenshot({ path: "video-check-frame.png" });
  await browser.close();
  server.close();
})();
