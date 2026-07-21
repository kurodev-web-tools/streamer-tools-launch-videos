const { test, expect } = require("@playwright/test");

const targetUrl = "https://streamer-tools.kuro-lab.com/tools/schedule-calendar/";

async function settle(page, ms = 700) {
  await page.waitForTimeout(ms);
}

function viewButton(page, name) {
  return page.getByRole("button", { name, exact: true }).first();
}

function panelButton(page, name) {
  return page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
}

test.use({
  viewport: { width: 1920, height: 1080 },
  locale: "en-US",
  video: { mode: "on", size: { width: 1920, height: 1080 } },
  launchOptions: { channel: "chrome", slowMo: 70 }
});

test("schedule calendar real operation demo", async ({ page }) => {
  await page.goto(targetUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => {
    localStorage.removeItem("kuro-stream-kit:schedule-calendar:v2");
    localStorage.removeItem("kuro-stream-kit:schedule-calendar");
  });
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Schedule Calendar" })).toBeVisible();
  await settle(page, 1200);

  await viewButton(page, "Month").click();
  await settle(page, 1500);
  await viewButton(page, "Week").click();
  await settle(page, 1200);
  await viewButton(page, "Day").click();
  await settle(page, 1500);
  await viewButton(page, "Week").click();
  await settle(page, 900);

  await panelButton(page, "Schedule").click();
  await settle(page, 600);
  await page.getByRole("textbox").nth(0).fill("Weekend collab stream");
  await settle(page, 400);
  await page.getByRole("textbox").nth(2).fill("#VTuber #ENVtuber #Collab");
  await settle(page, 400);
  await page.getByRole("textbox").nth(3).fill("This weekend we are running a collab stream. Highlights and start time are ready to post together.");
  await settle(page, 500);
  await page.getByRole("button", { name: "Save", exact: true }).last().click();
  await settle(page, 1200);

  await panelButton(page, "Events").click();
  await settle(page, 1700);

  await panelButton(page, "Post assist").click();
  await settle(page, 1800);

  await panelButton(page, "Settings").click();
  await settle(page, 1600);

  await viewButton(page, "Month").click();
  await settle(page, 1700);
  await viewButton(page, "Week").click();
  await settle(page, 1000);
  await viewButton(page, "Day").click();
  await settle(page, 1200);
});
