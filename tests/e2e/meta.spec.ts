import { test, expect } from "@playwright/test";

test("les métadonnées Open Graph d'un article sont complètes", async ({
  page,
}) => {
  await page.goto("/blog/");
  await page.locator("a.blog-card").first().click();

  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    "content",
    "article",
  );
  await expect(
    page.locator('meta[property="article:published_time"]'),
  ).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /^https:\/\/epitexam\.github\.io\//,
  );
});

test("l'accueil reste en og:type website", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    "content",
    "website",
  );
});

test("aucun lien sitemap non standard", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('link[rel="sitemap"]')).toHaveCount(0);
});
