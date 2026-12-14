import { test, expect } from "@playwright/test";

test("le flux RSS répond et contient des articles", async ({ request }) => {
  const response = await request.get("/rss.xml");

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("xml");

  const body = await response.text();
  expect(body).toContain("<rss");
  expect(body).toMatch(/<item>/);
});

test("le sitemap exclut /muffin", async ({ request }) => {
  const index = await request.get("/sitemap-index.xml");
  expect(index.status()).toBe(200);

  const sitemaps = [...(await index.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, loc]) => new URL(loc).pathname)
    .filter((path) => path.endsWith(".xml"));

  expect(sitemaps.length).toBeGreaterThan(0);
  for (const path of sitemaps) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);

    const xml = await response.text();
    expect(xml).not.toContain("/muffin");
    expect(xml).toContain("/blog/");
  }
});
