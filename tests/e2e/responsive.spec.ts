import { test, expect } from "@playwright/test";

const pages = ["/", "/blog/", "/tools/", "/contact/"];
const widths = [320, 360, 768, 1440];

test("aucun débordement horizontal aux largeurs clés", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "un seul moteur suffit");

  for (const path of pages) {
    await page.goto(path);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${path} à ${width}px`).toBeLessThanOrEqual(1);
    }
  }
});
