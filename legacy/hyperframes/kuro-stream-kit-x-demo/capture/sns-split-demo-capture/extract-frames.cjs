const { chromium } = require("@playwright/test");
const http = require("http");
const fs = require("fs");
const path = require("path");

const videoPath = path.resolve("test-results/sns-split-demo-sns-split-image-maker-real-operation-demo/video.webm");
const hyperframesProject = process.env.SNS_SPLIT_HYPERFRAMES_PROJECT || "kuro-stream-kit-sns-split-real-demo";
const outputDir = path.resolve("../../hyperframes", hyperframesProject, "assets/real-frames");
const interval = 1.0;

function serveVideo(buffer) {
  const server = http.createServer((request, response) => {
    if (request.url === "/video.webm") {
      response.writeHead(200, {
        "Content-Type": "video/webm",
        "Content-Length": buffer.length,
        "Accept-Ranges": "bytes"
      });
      response.end(buffer);
      return;
    }
    response.writeHead(404);
    response.end();
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

async function seek(video, time) {
  await video.evaluate(
    (node, nextTime) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error(`seek timeout ${nextTime}`)), 10000);
        const done = () => {
          clearTimeout(timer);
          resolve();
        };
        node.addEventListener("seeked", done, { once: true });
        node.currentTime = nextTime;
      }),
    time
  );
}

(async () => {
  fs.rmSync(outputDir, { recursive: true, force: true });
  fs.mkdirSync(outputDir, { recursive: true });
  const server = await serveVideo(fs.readFileSync(videoPath));
  const { port } = server.address();
  const browser = await chromium.launch({ headless: true, channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1504, height: 846 }, deviceScaleFactor: 1 });
  await page.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;background:#fff">
        <video id="v" src="http://127.0.0.1:${port}/video.webm" muted playsinline style="width:1504px;height:846px;object-fit:cover;background:#fff"></video>
      </body>
    </html>
  `);
  const video = page.locator("#v");
  await video.evaluate(
    (node) =>
      new Promise((resolve, reject) => {
        if (node.readyState >= 1) {
          resolve();
          return;
        }
        const timer = setTimeout(() => reject(new Error("metadata timeout")), 15000);
        node.addEventListener(
          "loadedmetadata",
          () => {
            clearTimeout(timer);
            resolve();
          },
          { once: true }
        );
      })
  );
  const duration = await video.evaluate((node) => node.duration);
  const frameCount = Math.ceil(duration / interval) + 1;
  for (let index = 0; index < frameCount; index += 1) {
    const time = Math.min(index * interval, Math.max(duration - 0.05, 0));
    await seek(video, time);
    await video.screenshot({ path: path.join(outputDir, `frame-${String(index).padStart(3, "0")}.png`) });
  }
  fs.writeFileSync(path.join(outputDir, "frames.json"), JSON.stringify({ duration, interval, frameCount }, null, 2));
  await browser.close();
  server.close();
  console.log(`frames=${frameCount}`);
  console.log(`duration=${duration}`);
})();
