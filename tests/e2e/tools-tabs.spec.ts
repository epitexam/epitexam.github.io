import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/tools/");
});

test("un onglet affiche son panneau et désélectionne les autres", async ({
  page,
}) => {
  const tabs = page.getByRole("tab");
  const panels = page.getByRole("tabpanel", { includeHidden: true });

  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await expect(panels.first()).toBeVisible();

  await tabs.nth(1).click();

  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.first()).toHaveAttribute("aria-selected", "false");
  await expect(panels.nth(1)).toBeVisible();
  await expect(panels.first()).toBeHidden();
});

test("les onglets se pilotent au clavier", async ({ page }) => {
  const tabs = page.getByRole("tab");

  await tabs.first().focus();

  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");

  await page.keyboard.press("End");
  await expect(tabs.last()).toBeFocused();
  await expect(tabs.last()).toHaveAttribute("aria-selected", "true");

  await page.keyboard.press("Home");
  await expect(tabs.first()).toBeFocused();
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
});
