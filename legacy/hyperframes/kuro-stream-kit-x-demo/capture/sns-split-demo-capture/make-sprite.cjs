const { chromium } = require("@playwright/test");
const http = require("http");
const fs = require("fs");
const path = require("path");

const hyperframesProject = process.env.SNS_SPLIT_HYPERFRAMES_PROJECT || "kuro-stream-kit-sns-split-real-demo";
const framesDir = path.resolve("../../hyperframes", hyperframesProject, "assets/real-frames");
const outputPath = path.resolve("../../hyperframes", hyperframesProject, "assets/real-frames/sns-split-sprite.png");
const framesMetaPath = path.join(framesDir, "frames.json");
const width = 1504;
const height = 846;
const frameCount = JSON.parse(fs.readFileSync(framesMetaPath, "utf8")).frameCount;

const server = http.createServer((request, response) => {
  const match = request.url.match(/^\/frame-(\d{3})\.png$/);
  if (!match) {
    response.writeHead(404);
    response.end();
    return;
  }
  const filePath = path.join(framesDir, `frame-${match[1]}.png`);
  if (!fs.existsSync(filePath)) {
    response.writeHead(404);
    response.end();
    return;
  }
  response.writeHead(200, { "Content-Type": "image/png", "Access-Control-Allow-Origin": "*" });
  fs.createReadStream(filePath).pipe(response);
});

(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const browser = await chromium.launch({ headless: true, channel: "chrome" });
  const page = await browser.newPage();
  const dataUrl = await page.evaluate(
    async ({ port, frameCount, width, height }) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height * frameCount;
      const context = canvas.getContext("2d");
      for (let index = 0; index < frameCount; index += 1) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = `http://127.0.0.1:${port}/frame-${String(index).padStart(3, "0")}.png`;
        await img.decode();
        context.drawImage(img, 0, index * height, width, height);
      }
      return canvas.toDataURL("image/png");
    },
    { port, frameCount, width, height }
  );
  fs.writeFileSync(outputPath, Buffer.from(dataUrl.split(",")[1], "base64"));
  fs.writeFileSync(path.join(framesDir, "sprite.json"), JSON.stringify({ frameCount, width, height }, null, 2));
  await browser.close();
  server.close();
  console.log(outputPath);
})();
