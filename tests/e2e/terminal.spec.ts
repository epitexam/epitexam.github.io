import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/muffin/");
});

test("le terminal gère commandes, historique et complétion", async ({
  page,
}) => {
  const input = page.getByLabel("Commande terminal");
  const output = page.locator("[data-output]");

  await input.fill("help");
  await input.press("Enter");
  await expect(output).toContainText("Commandes disponibles");

  await input.fill("he");
  await input.press("Tab");
  await expect(input).toHaveValue("help ");

  await input.press("ArrowUp");
  await expect(input).toHaveValue("help");

  await input.fill("inconnue");
  await input.press("Enter");
  await expect(output).toContainText("command not found");

  await input.fill("clear");
  await input.press("Enter");
  await expect(output.locator(".terminal-line")).toHaveCount(0);
});
