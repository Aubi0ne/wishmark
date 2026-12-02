import { expect, test } from "@playwright/test";
import { assertNoA11yViolations } from "./a11y.ts";

test("affiche le coffre à idées et met à jour l'aperçu d'une idée cadeau", async ({ page }) => {
  await page.goto("/");
  await assertNoA11yViolations(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("WishMark");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Nouvelle idée");
  await page.getByLabel("Idée cadeau").fill("Casque audio");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Casque audio");
  await assertNoA11yViolations(page);
  const shots = process.env["VERIFY_ARTIFACTS_DIR"];
  if (shots !== undefined) {
    await page.screenshot({ path: `${shots}/accueil.png`, fullPage: true });
  }
});
