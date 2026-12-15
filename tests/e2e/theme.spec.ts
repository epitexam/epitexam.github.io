import { test, expect } from "@playwright/test";

test("le toggle change de thème, met à jour ARIA et persiste", async ({
  page,
}) => {
  await page.goto("/");
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: /thème/ });

  const initial = await html.getAttribute("data-theme");
  expect(initial).toMatch(/^(light|dark)$/);
  const next = initial === "light" ? "dark" : "light";

  const themeColor = page.locator('meta[name="theme-color"]');
  const colorBefore = await themeColor.getAttribute("content");

  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", next);
  await expect(themeColor).not.toHaveAttribute("content", colorBefore ?? "");
  await expect(toggle).toHaveAttribute(
    "aria-pressed",
    String(next === "light"),
  );

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", next);

  await page.goto("/about/");
  await expect(html).toHaveAttribute("data-theme", next);
});

test.describe("préférence système", () => {
  test.use({ colorScheme: "light" });

  test("le thème initial suit l'OS quand aucun choix n'est stocké", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});
