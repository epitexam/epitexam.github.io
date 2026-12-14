import { test, expect } from "@playwright/test";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test("progression de lecture, retour en haut et copie de code", async ({
  page,
}) => {
  await page.goto("/blog/");

  const card = page
    .locator("a.blog-card")
    .filter({ hasNotText: "En préparation" })
    .first();
  const title = await card.locator(".card-title").innerText();
  await card.click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);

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
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  const copy = page.getByRole("button", { name: "Copier le bloc de code" });
  await expect(copy.first()).toBeAttached();
  await copy.first().click();
  await expect(copy.first()).toHaveText("Copié");
});
