import { test, expect } from "@playwright/test";

test.describe("sans JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("les pages restent lisibles", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();

    await page.goto("/about/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("le menu mobile reste accessible", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "menu mobile uniquement");

    await page.goto("/");
    const menu = page.getByRole("navigation", { name: "Navigation mobile" });

    await expect(menu.getByRole("link", { name: "Blog" })).toBeVisible();
    await expect(page.locator("#menu-toggle")).toBeHidden();
  });
});
