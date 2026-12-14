import { test, expect } from "@playwright/test";
import { publicRoutes } from "./helpers/routes";

for (const route of publicRoutes) {
  test(`${route} répond 200 avec un seul titre principal`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(route);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page).toHaveTitle(/\S/);
    expect(pageErrors).toEqual([]);
  });
}

test("une URL inconnue affiche la page 404", async ({ page }) => {
  const response = await page.goto("/cette-page-nexiste-pas/");

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page introuvable" }),
  ).toBeVisible();
});
