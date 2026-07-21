const { test, expect } = require("@playwright/test");
const path = require("path");

const targetUrl = process.env.SNS_SPLIT_TARGET_URL || "https://streamer-tools.kuro-lab.com/tools/sns-split-image-maker/";
const demoLocale = process.env.SNS_SPLIT_DEMO_LOCALE || "ja-JP";
const isEnglishDemo = demoLocale.toLowerCase().startsWith("en");
const copy = isEnglishDemo
  ? {
      heading: "SNS Split Image Maker",
      split2: "2-split",
      split3: "3-split",
      split4: "4-split",
      openEditor: "Open editor",
      changePreset: "Change preset",
      frameAdd: "Frame add",
      individualAdd: "Individual add",
      order: "Order",
      final: "Final",
      edit: "Edit"
    }
  : {
      heading: "SNS分割画像メーカー",
      split2: "2分割",
      split3: "3分割",
      split4: "4分割",
      openEditor: "編集画面を開く",
      changePreset: "プリセットを変更",
      frameAdd: "フレーム追加",
      individualAdd: "個別追加",
      order: "投稿順",
      final: "完成形",
      edit: "編集"
    };

async function settle(page, ms = 700) {
  await page.waitForTimeout(ms);
}

async function clearDemoState(page) {
  await page.evaluate(async () => {
    window.localStorage.removeItem("v-streamer-tools:sns-split-image-maker:draft:v1");
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith("v-streamer-tools:tool-handoff:v1:"))
      .forEach((key) => window.localStorage.removeItem(key));
    await new Promise((resolve) => {
      const request = indexedDB.deleteDatabase("v-streamer-tools:sns-split-image-maker");
      request.onsuccess = request.onerror = request.onblocked = () => resolve();
    });
  });
}

async function clickPresetCard(page, title) {
  await page
    .locator("article")
    .filter({ hasText: title })
    .getByRole("button", { name: copy.openEditor })
    .click();
}

async function uploadDemoImages(page) {
  const sampleDir = path.resolve("sample-images");
  const files = [
    "main-image.png",
    "slot-01.png",
    "slot-02.png",
    "slot-03.png",
    "slot-04.png",
    "slot-05.png",
    "slot-06.png",
    "slot-07.png",
    "slot-08.png"
  ].map((file) => path.join(sampleDir, file));
  const inputs = page.locator('input[type="file"]');
  await expect(inputs).toHaveCount(9);
  for (let index = 0; index < files.length; index += 1) {
    await inputs.nth(index).setInputFiles(files[index]);
    await page.waitForTimeout(index === 0 ? 450 : 180);
  }
}

test.use({
  viewport: { width: 1920, height: 1080 },
  video: { mode: "on", size: { width: 1920, height: 1080 } },
  launchOptions: { channel: "chrome", slowMo: 70 },
  locale: demoLocale,
  extraHTTPHeaders: { "Accept-Language": isEnglishDemo ? "en-US,en;q=0.9" : "ja-JP,ja;q=0.9" },
  acceptDownloads: true
});

test("sns split image maker real operation demo", async ({ page }) => {
  await page.goto(targetUrl, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: copy.heading })).toBeVisible();
  await clearDemoState(page);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: copy.heading })).toBeVisible();
  await settle(page, 1400);

  await page.locator("article").filter({ hasText: copy.split2 }).hover();
  await settle(page, 1100);
  await page.locator("article").filter({ hasText: copy.split3 }).hover();
  await settle(page, 1200);
  await page.locator("article").filter({ hasText: copy.split4 }).hover();
  await settle(page, 1900);

  await clickPresetCard(page, copy.split4);
  await expect(page.getByRole("button", { name: copy.changePreset })).toBeVisible();
  await settle(page, 1000);

  await uploadDemoImages(page);
  await settle(page, 1200);

  await page.getByRole("button", { name: copy.frameAdd }).click();
  await settle(page, 1900);
  await page.getByRole("button", { name: copy.individualAdd }).click();
  await settle(page, 2100);

  await page.getByRole("button", { name: copy.order }).click();
  await settle(page, 2300);
  await page.getByRole("button", { name: copy.final }).click();
  await settle(page, 2400);
  await page.getByRole("button", { name: copy.edit }).first().click();
  await settle(page, 2000);

  await page.mouse.wheel(0, 500);
  await settle(page, 1200);
  await page.mouse.wheel(0, -500);
  await settle(page, 1800);
});
