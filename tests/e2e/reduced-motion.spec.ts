import { test, expect } from "@playwright/test";

test.describe("mouvement réduit", () => {
  test.use({ reducedMotion: "reduce" });

  test("les contenus révélés au scroll restent visibles", async ({ page }) => {
    await page.goto("/");

    const reveal = page.locator(".reveal").first();
    await expect(reveal).toBeVisible();
    await expect(reveal).toHaveCSS("opacity", "1");
  });
});
