import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "menu mobile uniquement");
  await page.goto("/");
});

test("le menu mobile s'ouvre, se ferme au clic extérieur et gère inert", async ({
  page,
}) => {
  const toggle = page.getByRole("button", { name: /menu/i });
  const menu = page.getByRole("navigation", { name: "Navigation mobile" });

  await expect(menu).toHaveAttribute("inert", "");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(menu).not.toHaveAttribute("inert");
  await expect(menu.getByRole("link", { name: "Blog" })).toBeVisible();

  await page.mouse.click(5, 800);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toHaveAttribute("inert", "");
});

test("Escape ferme le menu et rend le focus au bouton", async ({ page }) => {
  const toggle = page.getByRole("button", { name: /menu/i });

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Escape");

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});
