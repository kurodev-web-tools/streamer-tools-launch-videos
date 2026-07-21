const { test, expect } = require("@playwright/test");

const targetUrl = "https://streamer-tools.kuro-lab.com/tools/thumbnail-editor/";

async function settle(page, ms = 700) {
  await page.waitForTimeout(ms);
}

async function clearDemoState(page) {
  await page.evaluate(() => {
    [
      "v-streamer-tools:thumbnail-editor:draft:v1",
      "v-streamer-tools:thumbnail-editor:preset-discovery:v1",
      "v-streamer-tools:thumbnail-editor:recent-fonts:v1",
      "v-streamer-tools:thumbnail-editor:user-material-refs:v1"
    ].forEach((key) => window.localStorage.removeItem(key));
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith("v-streamer-tools:tool-handoff:v1:"))
      .forEach((key) => window.localStorage.removeItem(key));
  });
}

async function installDemoStateReset(page) {
  await page.addInitScript(() => {
    [
      "v-streamer-tools:thumbnail-editor:draft:v1",
      "v-streamer-tools:thumbnail-editor:preset-discovery:v1",
      "v-streamer-tools:thumbnail-editor:recent-fonts:v1",
      "v-streamer-tools:thumbnail-editor:user-material-refs:v1"
    ].forEach((key) => window.localStorage.removeItem(key));
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith("v-streamer-tools:tool-handoff:v1:"))
      .forEach((key) => window.localStorage.removeItem(key));
  });
}

async function scrollEditorMain(page, top) {
  await page.locator("main.scrollbar-accent").first().evaluate((element, scrollTop) => {
    element.scrollTop = scrollTop;
  }, top);
}

async function clickPresetCard(page, presetName) {
  const clicked = await page.evaluate((name) => {
    const buttons = Array.from(document.querySelectorAll("button"));
    let best = null;
    for (const button of buttons) {
      const text = (button.textContent || "").replace(/\s+/g, " ").trim();
      const rect = button.getBoundingClientRect();
      if (text !== "このプリセットを使用" || rect.width === 0 || rect.height === 0) {
        continue;
      }
      let node = button.parentElement;
      for (let depth = 0; node && depth < 8; depth += 1, node = node.parentElement) {
        const blockText = (node.textContent || "").replace(/\s+/g, " ");
        if (blockText.includes(name) && blockText.includes("このプリセットを使用") && blockText.length < 700) {
          const score = blockText.length;
          if (!best || score < best.score) {
            best = { score, button };
          }
          break;
        }
      }
    }
    if (!best) {
      return false;
    }
    best.button.click();
    return true;
  }, presetName);
  if (!clicked) {
    throw new Error(`Preset card not found: ${presetName}`);
  }
}

async function scrollSidePanelToTextSettings(page) {
  await page.locator("div.h-full.space-y-3.overflow-y-auto").evaluate((element) => {
    element.scrollTop = 2200;
  });
}

async function scrollSidePanelToTop(page) {
  await page.locator("div.h-full.space-y-3.overflow-y-auto").evaluate((element) => {
    element.scrollTop = 0;
  });
}

async function scrollSidePanelToImageHandoff(page) {
  await page.locator("div.h-full.space-y-3.overflow-y-auto").evaluate((element) => {
    element.scrollTop = 2450;
  });
}

async function clickVisibleButton(page, label) {
  const clicked = await page.evaluate((targetLabel) => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const button = buttons.find((item) => {
      const text = (item.textContent || "").replace(/\s+/g, " ").trim();
      const rect = item.getBoundingClientRect();
      return text === targetLabel && rect.width > 0 && rect.height > 0 && rect.top >= 0 && rect.bottom <= window.innerHeight;
    });
    if (!button) {
      return false;
    }
    button.click();
    return true;
  }, label);
  if (!clicked) {
    throw new Error(`Visible button not found: ${label}`);
  }
}

test.use({
  viewport: { width: 1920, height: 1080 },
  video: { mode: "on", size: { width: 1920, height: 1080 } },
  launchOptions: { channel: "chrome", slowMo: 80 },
  acceptDownloads: true
});

test("thumbnail editor real operation demo", async ({ page }) => {
  await installDemoStateReset(page);
  await page.goto(targetUrl, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Thumbnail Editor" })).toBeVisible();
  await clearDemoState(page);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Thumbnail Editor" })).toBeVisible();
  await settle(page, 1400);

  await scrollEditorMain(page, 900);
  await settle(page, 1400);
  await scrollEditorMain(page, 1250);
  await settle(page, 1300);
  await clickPresetCard(page, "切り抜き");
  await settle(page, 800);
  const plainApplyButton = page.getByRole("button", { name: "プリセットをそのまま適用" });
  if (await plainApplyButton.isVisible()) {
    await plainApplyButton.click();
  }
  await expect(page.getByRole("button", { name: /切り抜き の選択肢を開く|切り抜き/ }).first()).toBeVisible();
  await settle(page, 1700);

  await scrollEditorMain(page, 0);
  await settle(page, 1200);
  await page.mouse.move(1730, 560);
  await scrollSidePanelToTextSettings(page);
  await settle(page, 1100);
  await page.locator("textarea").first().fill("切り抜き公開中 / 見どころ3選");
  await settle(page, 1600);

  await scrollSidePanelToTop(page);
  await settle(page, 500);
  await clickVisibleButton(page, "▧ 画像");
  await scrollSidePanelToImageHandoff(page);
  await settle(page, 4300);
});
