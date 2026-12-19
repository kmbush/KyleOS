// Captures every screen in both themes for the PR screenshot comment. Not a test
// of behavior: CI compares the images with the base branch and posts what changed.
import { join } from "node:path";
import type { Page } from "@playwright/test";
import { expect, test } from "../e2e/fixtures";

const OUT = process.env.SCREENSHOTS_DIR ?? "test-results/screens";
const PHONE = { width: 390, height: 844 };

// The search text that opens each app from Spotlight, keyed by window id.
// No Snake: its board size varies from run to run until #9 is fixed.
const APPS = {
  about: "About",
  writing: "Writing",
  certs: "Certifications",
  life: "Life",
  contact: "Contact",
};

for (const theme of ["dark", "light"] as const) {
  test.describe(theme, () => {
    test.beforeEach(async ({ page }) => {
      // Two runs must give the same pixels, so the on-screen clock is frozen.
      await page.clock.setFixedTime(new Date("2026-01-05T17:00:00Z"));
      await page.addInitScript((t) => localStorage.setItem("kyleos-theme", t), theme);
    });

    const capture = async (page: Page, name: string) => {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: join(OUT, `${name}.${theme}.png`), caret: "hide" });
    };

    test("desktop", async ({ page }) => {
      await page.goto("/");
      await expect(page.getByText("Welcome to KyleOS")).toBeVisible();
      await capture(page, "desktop");
      await page.keyboard.press("Control+k");
      await expect(page.getByPlaceholder("Search apps, projects, sections…")).toBeFocused();
      await capture(page, "desktop-spotlight");
    });

    for (const [id, label] of Object.entries(APPS)) {
      test(`desktop ${id}`, async ({ page }) => {
        await page.goto("/");
        await page.locator('[data-window="help"]').getByTitle("close").click();
        await page.keyboard.press("Control+k");
        await page.getByPlaceholder("Search apps, projects, sections…").fill(label);
        await page.keyboard.press("Enter");
        await expect(page.locator(`[data-window="${id}"]`)).toBeVisible();
        await capture(page, `desktop-${id}`);
      });
    }

    test("desktop info", async ({ page }) => {
      await page.goto("/");
      await page.locator('[data-window="help"]').getByTitle("close").click();
      await page.getByRole("button", { name: "◆ KyleOS" }).click();
      await page.getByText("About KyleOS").click();
      await expect(page.locator('[data-window="info"]')).toBeVisible();
      await capture(page, "desktop-info");
    });

    test("login", async ({ page }) => {
      await page.goto("/#admin");
      await expect(page.getByText("Welcome to KyleOS")).toBeVisible();
      await capture(page, "login");
    });

    test("mobile", async ({ page }) => {
      await page.setViewportSize(PHONE);
      await page.goto("/");
      await page.getByTitle("About").click({ trial: true }); // waits out the boot overlay
      await capture(page, "mobile");
      await page.getByTitle("About").click();
      await expect(page.getByTitle("Back")).toBeVisible();
      await capture(page, "mobile-about");
    });
  });
}
