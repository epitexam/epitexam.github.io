import { test, expect } from "@playwright/test";

/**
 * Parcourt les liens <a> internes depuis l'accueil et vérifie que chaque
 * destination répond sans erreur. Les liens externes ne sont pas testés
 * (dépendances tierces, cf. bonnes pratiques Playwright).
 */
test("tous les liens internes répondent", async ({ request }, testInfo) => {
  const baseURL = testInfo.project.use.baseURL;
  if (!baseURL) throw new Error("baseURL manquant dans la configuration");

  const toVisit = ["/"];
  const visited = new Set<string>();
  let checked = 0;

  while (toVisit.length > 0 && checked < 40) {
    const path = toVisit.shift();
    if (!path || visited.has(path)) continue;
    visited.add(path);

    const response = await request.get(path);
    expect(response.status(), `GET ${path}`).toBeLessThan(400);
    checked += 1;

    const contentType = response.headers()["content-type"] ?? "";
    if (!contentType.includes("text/html")) continue;

    const html = await response.text();
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      if (!href || /^(mailto|tel|javascript):/i.test(href)) continue;
      const url = new URL(href, `${baseURL}${path}`);
      if (url.origin !== new URL(baseURL).origin) continue;
      url.hash = "";
      const next = url.pathname + url.search;
      if (!visited.has(next)) toVisit.push(next);
    }
  }

  expect(checked, "au moins quelques pages visitées").toBeGreaterThan(5);
});
