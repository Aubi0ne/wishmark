import { expect, it } from "vitest";
import { formatIdeaLabel } from "../index.ts";

it("normalise un titre d'idée cadeau", () => {
  expect(formatIdeaLabel("  Casque   audio  ")).toBe("Casque audio");
});

it("affiche un libellé par défaut quand le titre est vide", () => {
  expect(formatIdeaLabel("   ")).toBe("Nouvelle idée");
});
