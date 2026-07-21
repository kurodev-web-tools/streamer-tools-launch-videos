const { chromium } = require("@playwright/test");
const http = require("http");
const fs = require("fs");
const path = require("path");

const videoPath = path.resolve("test-results/thumbnail-demo-thumbnail-editor-real-operation-demo/video.webm");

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

(async () => {
  const server = await serveVideo(fs.readFileSync(videoPath));
  const { port } = server.address();
  const browser = await chromium.launch({ headless: true, channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.setContent(`
    <!doctype html>
    <html>
      <body style="margin:0;background:#fff">
        <video id="v" src="http://127.0.0.1:${port}/video.webm" muted playsinline style="width:1920px;height:1080px;object-fit:cover"></video>
      </body>
    </html>
  `);
  const duration = await page.locator("#v").evaluate(
    (node) =>
      new Promise((resolve, reject) => {
        if (node.readyState >= 1) {
          resolve(node.duration);
          return;
        }
        const timer = setTimeout(() => reject(new Error("metadata timeout")), 15000);
        node.addEventListener(
          "loadedmetadata",
          () => {
            clearTimeout(timer);
            resolve(node.duration);
          },
          { once: true }
        );
      })
  );
  await page.locator("#v").screenshot({ path: "video-check-frame.png" });
  console.log(`duration=${duration}`);
  await browser.close();
  server.close();
})();
