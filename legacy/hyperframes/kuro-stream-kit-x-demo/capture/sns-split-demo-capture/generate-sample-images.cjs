const { chromium } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const outputDir = path.resolve("sample-images");

const samples = [
  { name: "main-image.png", width: 1920, height: 1080, title: "STREAM HIGHLIGHT", sub: "Kuro Stream Kit", a: "#10202b", b: "#00a69c", c: "#dff6f3" },
  { name: "slot-01.png", width: 1920, height: 1080, title: "START", sub: "Opening", a: "#16324a", b: "#62d0ff", c: "#f7fbff" },
  { name: "slot-02.png", width: 1920, height: 1080, title: "TALK", sub: "Chat", a: "#3b1d49", b: "#ff86d6", c: "#fff3fb" },
  { name: "slot-03.png", width: 1920, height: 1080, title: "GAME", sub: "Play", a: "#173b2a", b: "#8bea87", c: "#f5fff3" },
  { name: "slot-04.png", width: 1920, height: 1080, title: "CLIP", sub: "Moment", a: "#4a2716", b: "#ffc268", c: "#fff7e8" },
  { name: "slot-05.png", width: 1920, height: 1080, title: "INFO", sub: "Notice", a: "#1f2b47", b: "#9fb8ff", c: "#f1f5ff" },
  { name: "slot-06.png", width: 1920, height: 1080, title: "NEXT", sub: "Schedule", a: "#2c3b23", b: "#c6ef7d", c: "#fbfff0" },
  { name: "slot-07.png", width: 1920, height: 1080, title: "THANKS", sub: "Credit", a: "#402136", b: "#ffadc9", c: "#fff3f7" },
  { name: "slot-08.png", width: 1920, height: 1080, title: "END", sub: "Wrap", a: "#172f36", b: "#70f0dc", c: "#effffc" }
];

async function drawSample(page, sample) {
  const dataUrl = await page.evaluate((item) => {
    const canvas = document.createElement("canvas");
    canvas.width = item.width;
    canvas.height = item.height;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, item.width, item.height);
    gradient.addColorStop(0, item.a);
    gradient.addColorStop(1, item.b);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, item.width, item.height);

    ctx.globalAlpha = 0.18;
    ctx.fillStyle = "#ffffff";
    for (let x = -200; x < item.width; x += 240) {
      ctx.fillRect(x, 0, 70, item.height);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = "rgba(0,0,0,0.26)";
    ctx.fillRect(120, 120, item.width - 240, item.height - 240);
    ctx.strokeStyle = item.c;
    ctx.lineWidth = 10;
    ctx.strokeRect(120, 120, item.width - 240, item.height - 240);

    ctx.fillStyle = item.c;
    ctx.font = "900 132px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(item.title, 190, 510);
    ctx.font = "700 54px system-ui, sans-serif";
    ctx.fillText(item.sub, 198, 610);

    ctx.font = "800 40px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("demo asset", item.width - 190, item.height - 170);
    return canvas.toDataURL("image/png");
  }, sample);
  fs.writeFileSync(path.join(outputDir, sample.name), Buffer.from(dataUrl.split(",")[1], "base64"));
}

(async () => {
  fs.mkdirSync(outputDir, { recursive: true });
  const browser = await chromium.launch({ headless: true, channel: "chrome" });
  const page = await browser.newPage();
  for (const sample of samples) {
    await drawSample(page, sample);
  }
  await browser.close();
  console.log(`created ${samples.length} sample images in ${outputDir}`);
})();
