import { test, expect } from "@playwright/test";

// clipboard-write est accordé par défaut au navigateur actif ; WebKit
// refuse explicitement cette permission dans le contexte de test.
test.use({ permissions: ["clipboard-read"] });

const openFirstArticle = async (page: import("@playwright/test").Page) => {
  await page.goto("/blog/");
  const card = page
    .locator("a.blog-card")
    .filter({ hasNotText: "En préparation" })
    .first();
  const title = await card.locator(".card-title").innerText();
  await card.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
};

test("progression de lecture et retour en haut", async ({ page }) => {
  await openFirstArticle(page);

  const progress = page.locator("[data-progress]");
  const toTop = page.locator("[data-to-top]");
  const progressValue = async () => {
    const style = await progress.getAttribute("style");
    return Number(style?.match(/scaleX\(([\d.]+)\)/)?.[1] ?? 0);
  };

  await expect.poll(progressValue).toBe(0);

  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight / 2),
  );

  await expect.poll(progressValue).toBeGreaterThan(0);
  await expect(toTop).toHaveClass(/is-visible/);

  await toTop.click();
  // WebKit peut conserver une fraction de pixel après le scroll smooth,
  // et le scroll animé est plus lent quand la suite tourne en parallèle.
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 15_000 })
    .toBeLessThan(1);
});

test("copie d'un bloc de code", async ({ page }, testInfo) => {
  test.skip(
    testInfo.project.name === "webkit",
    "presse-papiers non fiable en WebKit headless",
  );

  await openFirstArticle(page);

  const copy = page.getByRole("button", { name: "Copier le bloc de code" });
  await expect(copy.first()).toBeAttached();
  await copy.first().click();
  await expect(copy.first()).toHaveText("Copié");
});
