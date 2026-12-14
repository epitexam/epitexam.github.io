import { test, expect } from "@playwright/test";
import path from "node:path";

// Thème sombre forcé : indépendant de la préférence de la machine.
test.use({ colorScheme: "dark" });

const pages = ["/", "/blog/", "/tools/", "/about/", "/contact/"];

for (const route of pages) {
  test(`capture ${route}`, async ({ page }, testInfo) => {
    // Baselines générées pour Chromium/Linux uniquement : les autres
    // moteurs ont leur propre rendu et exigeraient leurs propres captures.
    test.skip(
      testInfo.project.name !== "chromium",
      "baselines Chromium uniquement",
    );

    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);

    const name = route === "/" ? "home" : route.replaceAll("/", "");
    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage: false,
      animations: "disabled",
      maxDiffPixelRatio: 0.01,
      stylePath: path.join(import.meta.dirname, "helpers/screenshot.css"),
    });
  });
}
