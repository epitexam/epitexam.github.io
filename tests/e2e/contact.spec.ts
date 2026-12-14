import { test, expect } from "@playwright/test";

const fillValidForm = async (page: import("@playwright/test").Page) => {
  await page.getByLabel("Votre nom").fill("Jane Doe");
  await page.getByLabel("Votre email").fill("jane@example.com");
  await page
    .getByLabel("Votre message")
    .fill("Bonjour, je souhaite discuter d'un projet web.");
  await page.getByLabel(/J'accepte/).check();
};

test.beforeEach(async ({ page }) => {
  await page.goto("/contact/");
});

test("la soumission vide affiche les quatre erreurs et focalise le nom", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Envoyer" }).click();

  await expect(page.locator("#name-error")).toBeVisible();
  await expect(page.locator("#email-error")).toBeVisible();
  await expect(page.locator("#message-error")).toBeVisible();
  await expect(page.locator("#privacy-error")).toBeVisible();
  await expect(page.getByLabel("Votre nom")).toBeFocused();
});

test("un email invalide est signalé", async ({ page }) => {
  await fillValidForm(page);
  await page.getByLabel("Votre email").fill("pas-un-email");
  await page.getByRole("button", { name: "Envoyer" }).click();

  await expect(page.locator("#email-error")).toHaveText(
    "Adresse email invalide.",
  );
});

test("un message trop court est signalé", async ({ page }) => {
  await fillValidForm(page);
  await page.getByLabel("Votre message").fill("court");
  await page.getByRole("button", { name: "Envoyer" }).click();

  await expect(page.locator("#message-error")).toContainText("minimum");
});

test("le compteur de caractères et la barre de progression suivent la saisie", async ({
  page,
}) => {
  await page.getByLabel("Votre message").fill("a".repeat(100));

  await expect(page.locator("#charCount")).toHaveText("100");
  await expect(page.locator("#charProgressTrack")).toHaveAttribute(
    "aria-valuenow",
    "100",
  );
  const progress = await page
    .locator("#charProgress")
    .evaluate((el) => getComputedStyle(el).getPropertyValue("--progress").trim());
  expect(progress).toBe("0.05");
});

test("une soumission valide envoie les données à Formspree", async ({
  page,
}) => {
  let payload: string | null = null;

  await page.route("https://formspree.io/**", async (route) => {
    payload = route.request().postData();
    await route.fulfill({
      status: 200,
      contentType: "text/html; charset=utf-8",
      body: "<!doctype html><html><body><h1>Message reçu</h1></body></html>",
    });
  });

  await fillValidForm(page);
  await page.getByRole("button", { name: "Envoyer" }).click();

  await expect(
    page.getByRole("heading", { name: "Message reçu" }),
  ).toBeVisible();

  expect(payload).not.toBeNull();
  expect(payload).toContain("name=Jane+Doe");
  expect(payload).toContain("email=jane%40example.com");
  await expect(
    page.getByRole("heading", { name: "Message reçu" }),
  ).toBeVisible();
});
